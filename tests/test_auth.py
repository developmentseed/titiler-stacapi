"""Test authentication forwarding and asset env hook."""

import json
import os
from unittest.mock import MagicMock

import pystac
import pytest
import rasterio
from fastapi import HTTPException
from geojson_pydantic import Point

from titiler.stacapi import backend, dependencies, factory, reader
from titiler.stacapi.backend import STACAPIBackend
from titiler.stacapi.factory import _collection_hashkey
from titiler.stacapi.settings import AuthSettings

from .conftest import mock_rasterio_open

DATA_DIR = os.path.join(os.path.dirname(__file__), "fixtures")
TILE = "tiles/WebMercatorQuad/15/8589/12849.png?assets=cog"
ITEM_TILE = (
    f"/collections/noaa-emergency-response/items/20200307aC0853900w361030/{TILE}"
)
COLLECTION_TILE = f"/collections/noaa-emergency-response/{TILE}"
TILEJSON = (
    "/collections/noaa-emergency-response/WebMercatorQuad/tilejson.json?assets=cog"
)
WMTS_TILE = (
    "/wmts?service=WMTS&version=1.0.0&request=GetTile&style=default"
    "&layer=noaa-emergency-response_visual&format=image/png&tilematrixset=WebMercatorQuad"
    "&tilematrix=15&tilerow=12849&tilecol=8589&TIME=2020-03-07"
)
AUTH = {"Authorization": "Bearer abc"}

with open(os.path.join(DATA_DIR, "20200307aC0853900w361030.json")) as f:
    ITEM = json.load(f)
HREF = ITEM["assets"]["cog"]["href"]


@pytest.fixture
def stac(monkeypatch):
    """Mock the STAC API (and asset reads); return the `StacApiIO` mocks."""
    for module in (dependencies, backend, factory):
        module.ttl_cache.clear()

    collection = pystac.Collection.from_file(
        os.path.join(DATA_DIR, "noaa-emergency-response.json")
    )
    collection.extra_fields["renders"] = {"visual": {"assets": ["cog"]}}

    mocks = {}
    for target in [
        "titiler.stacapi.dependencies.StacApiIO",
        "titiler.stacapi.dependencies.ItemSearch",
        "titiler.stacapi.backend.StacApiIO",
        "titiler.stacapi.backend.ItemSearch",
        "titiler.stacapi.backend.Client",
        "titiler.stacapi.factory.StacApiIO",
        "titiler.stacapi.factory.Client",
        "rio_tiler.io.rasterio.rasterio",
    ]:
        mocks[target] = MagicMock()
        monkeypatch.setattr(target, mocks[target])

    mocks["rio_tiler.io.rasterio.rasterio"].open = mock_rasterio_open
    search = mocks["titiler.stacapi.dependencies.ItemSearch"].return_value
    search.items.return_value = [pystac.Item.from_dict(ITEM)]
    search = mocks["titiler.stacapi.backend.ItemSearch"].return_value
    search.items_as_dicts.return_value = [ITEM]
    client = mocks["titiler.stacapi.backend.Client"].open.return_value
    client.get_collection.return_value = collection
    client = mocks["titiler.stacapi.factory.Client"].open.return_value
    client.get_collections.return_value = [collection]

    return [
        mocks[f"titiler.stacapi.{m}.StacApiIO"]
        for m in ("dependencies", "backend", "factory")
    ]


@pytest.fixture
def hook_calls(monkeypatch):
    """Set an asset env hook which records its calls and the read env."""
    calls: list[tuple] = []
    enter = reader.Env.__enter__

    def spy(self):
        env = enter(self)
        calls.append(("env", rasterio.env.getenv().get("FOO")))
        return env

    def hook(href, token):
        calls.append((href, token))
        return {"FOO": "bar"}

    monkeypatch.setattr(reader.Env, "__enter__", spy)
    monkeypatch.setattr(reader, "asset_env_hook", hook)
    return calls


@pytest.mark.parametrize("forward_auth", [False, True])
def test_forward_auth(forward_auth, stac, app, monkeypatch):
    """Authorization header is forwarded to the STAC API only when enabled."""
    monkeypatch.setattr(dependencies.auth_config, "forward_auth", forward_auth)
    expected = AUTH if forward_auth else {}

    for url in [ITEM_TILE, COLLECTION_TILE, TILEJSON, WMTS_TILE]:
        for stac_io in stac:
            stac_io.reset_mock()

        assert app.get(url, headers=AUTH).status_code == 200
        calls = [c for stac_io in stac for c in stac_io.call_args_list]
        assert calls and all(c.kwargs["headers"] == expected for c in calls), url


def test_cache_keys_per_token():
    """Different tokens give different cache entries."""
    a, b = {"Authorization": "Bearer a"}, {"Authorization": "Bearer b"}
    key = dependencies.get_stac_item.cache_key
    assert key("u", "c", "i", headers=a) != key("u", "c", "i", headers=b)

    src_a, src_b = (
        STACAPIBackend({"collections": ["c"]}, api_params={"url": "u", "headers": h})
        for h in (a, b)
    )
    geom = Point(type="Point", coordinates=(0, 0))
    key = STACAPIBackend.get_assets.cache_key
    assert key(src_a, geom) != key(src_b, geom)
    key = STACAPIBackend._get_collection.cache_key
    assert key(src_a, "c") != key(src_b, "c")

    collection = pystac.Collection.from_file(
        os.path.join(DATA_DIR, "noaa-emergency-response.json")
    )
    assert _collection_hashkey(None, collection, headers=a) != _collection_hashkey(
        None, collection, headers=b
    )


def test_asset_env_hook_setting(monkeypatch):
    """The hook is loaded from a `module:function` import path."""
    monkeypatch.setenv("TITILER_STACAPI_ASSET_ENV_HOOK", "os.path:join")
    assert AuthSettings().asset_env_hook is os.path.join


@pytest.mark.parametrize(
    "url", [ITEM_TILE, COLLECTION_TILE], ids=["item", "collection"]
)
def test_hook(url, stac, app, hook_calls):
    """Hook gets the token (None if anonymous) and its result is in the read env."""
    assert app.get(url, headers=AUTH).status_code == 200
    assert hook_calls == [(HREF, "abc"), ("env", "bar")]

    hook_calls.clear()
    assert app.get(url).status_code == 200
    assert hook_calls == [(HREF, None), ("env", "bar")]


@pytest.mark.parametrize(
    "url", [ITEM_TILE, COLLECTION_TILE], ids=["item", "collection"]
)
@pytest.mark.parametrize("status_code", [401, 403])
def test_hook_http_exception(url, status_code, stac, app, monkeypatch):
    """HTTPException raised by the hook reaches the client."""

    def hook(href, token):
        raise HTTPException(status_code, "Denied")

    monkeypatch.setattr(reader, "asset_env_hook", hook)
    response = app.get(url, headers=AUTH)
    assert response.status_code == status_code
    assert response.json() == {"detail": "Denied"}


def test_env_aws_credentials():
    """AWS credentials are set inside the context and removed after."""
    keys = {"AWS_ACCESS_KEY_ID": "key", "AWS_SECRET_ACCESS_KEY": "secret"}

    with rasterio.Env(CPL_DEBUG=False):
        with reader.Env(GDAL_CACHEMAX=64, **keys):
            env = rasterio.env.getenv()
            assert keys.items() <= env.items() and env["GDAL_CACHEMAX"] == 64

        assert not keys.keys() & rasterio.env.getenv().keys()

    with reader.Env(**keys):
        pass
    assert not rasterio.env.hasenv()
