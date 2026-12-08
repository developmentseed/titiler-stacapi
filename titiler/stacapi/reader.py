"""Custom STAC reader."""

import sys
from contextvars import ContextVar
from typing import Any, Sequence, Type

import attr
import pystac
import rasterio
from morecantile import TileMatrixSet
from rio_tiler.constants import WEB_MERCATOR_TMS, WGS84_CRS
from rio_tiler.errors import InvalidAssetName, MissingAssets
from rio_tiler.io import BaseReader, MultiBaseReader, Reader
from rio_tiler.io.stac import DEFAULT_VALID_TYPE, STAC_ALTERNATE_KEY, STACReader
from rio_tiler.types import AssetInfo, AssetType

from titiler.stacapi.settings import AuthSettings

if sys.version_info >= (3, 15):
    from typing import TypedDict
else:
    from typing_extensions import TypedDict

# Bearer token of the current request (set by `dependencies.AuthTokenParams`).
# NOTE: rio-tiler reads assets in a ThreadPoolExecutor, which does not copy
# contextvars, so readers capture the token when they are created.
current_auth_token: ContextVar[str | None] = ContextVar(
    "titiler_stacapi_auth_token", default=None
)


# `hook(href, token) -> dict`, imported once at startup
asset_env_hook = AuthSettings().asset_env_hook


def apply_asset_env_hook(info: AssetInfo, token: str | None) -> AssetInfo:
    """Merge the options returned by the asset env hook into `info["env"]`."""
    if asset_env_hook is not None:
        info.setdefault("env", {}).update(asset_env_hook(info["url"], token))

    return info


class Env(rasterio.Env):
    """rasterio.Env which accepts `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.

    rasterio.Env raises `EnvError` for those options (they are handled by boto3),
    so we set them as GDAL config options once the environment is entered. They
    are removed when exiting the context.
    """

    def __init__(self, *args: Any, **options: Any):
        """Pop AWS credentials from options."""
        self._aws_credentials = {
            key: options.pop(key)
            for key in ("AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY")
            if key in options
        }
        super().__init__(*args, **options)

    def __enter__(self):
        """Enter the environment and set AWS credentials."""
        env = super().__enter__()
        rasterio.env.setenv(**self._aws_credentials)
        return env


@attr.s
class STACAPIReader(STACReader):
    """Custom STAC Reader.

    Only accept `pystac.Item` as input (while rio_tiler.io.STACReader accepts url or pystac.Item)

    """

    input: pystac.Item = attr.ib()

    tms: TileMatrixSet = attr.ib(default=WEB_MERCATOR_TMS)
    minzoom: int = attr.ib(default=None)
    maxzoom: int = attr.ib(default=None)

    include_assets: set[str] | None = attr.ib(default=None)
    exclude_assets: set[str] | None = attr.ib(default=None)

    include_asset_types: set[str] = attr.ib(default=DEFAULT_VALID_TYPE)
    exclude_asset_types: set[str] | None = attr.ib(default=None)

    assets: Sequence[str] = attr.ib(init=False)
    default_assets: Sequence[AssetType] | None = attr.ib(default=None)

    reader: type[BaseReader] = attr.ib(default=Reader)
    reader_options: dict = attr.ib(factory=dict)

    ctx: type[rasterio.Env] = attr.ib(default=Env)

    # Bearer token passed to the asset env hook
    auth_token: str | None = attr.ib(factory=current_auth_token.get)

    # item is a `input` attribute in the rio-tiler `STACReader`
    # we move it outside the `init` method because we will take the `pystac.Item`
    # directly as input.
    item: Any = attr.ib(init=False)
    fetch_options: dict = attr.ib(init=False)

    def __attrs_post_init__(self):
        """set self.item from input."""
        self.item = self.input
        super().__attrs_post_init__()

    def _get_asset_info(self, asset: AssetType) -> AssetInfo:
        """Get asset info and apply the asset env hook."""
        return apply_asset_env_hook(super()._get_asset_info(asset), self.auth_token)


class Item(TypedDict, extra_items=True):  # type: ignore[call-arg]
    """Simple STAC Item model."""

    id: str
    collection: str
    bbox: tuple[float, float, float, float]
    properties: dict | None
    assets: dict[str, dict[str, Any]]


@attr.s
class SimpleSTACReader(MultiBaseReader):
    """Simplified STAC Reader.

    Inputs should be in form of:
    ```json
    {
        "id": "IAMASTACITEM",
        "collection": "mycollection",
        "bbox": (0, 0, 10, 10),
        "assets": {
            "COG": {
                "href": "https://somewhereovertherainbow.io/cog.tif"
            }
        }
    }
    ```

    """

    input: Item = attr.ib()

    tms: TileMatrixSet = attr.ib(default=WEB_MERCATOR_TMS)
    minzoom: int = attr.ib(default=None)
    maxzoom: int = attr.ib(default=None)

    assets: Sequence[str] = attr.ib(init=False)
    default_assets: Sequence[str] | None = attr.ib(default=None)

    reader: Type[BaseReader] = attr.ib(default=Reader)
    reader_options: dict = attr.ib(factory=dict)

    ctx: type[rasterio.Env] = attr.ib(default=Env)

    # Bearer token passed to the asset env hook
    auth_token: str | None = attr.ib(factory=current_auth_token.get)

    def __attrs_post_init__(self) -> None:
        """Set reader spatial infos and list of valid assets."""
        self.bounds = self.input["bbox"]
        self.crs = WGS84_CRS  # Per specification STAC items are in WGS84

        self.minzoom = self.minzoom if self.minzoom is not None else self._minzoom
        self.maxzoom = self.maxzoom if self.maxzoom is not None else self._maxzoom

        self.assets = list(self.input["assets"])
        if not self.assets:
            raise MissingAssets(
                "No valid asset found. Asset's media types not supported"
            )

    def _get_asset_info(self, asset: AssetType) -> AssetInfo:  # noqa: C901
        """Validate asset names and return asset's url.

        Args:
            asset (str): STAC asset name.

        Returns:
            str: STAC asset href.

        """
        if isinstance(asset, str):
            asset = {"name": asset}

        if not asset.get("name"):
            raise ValueError("asset dictionary does not have `name` key")

        asset_name = asset["name"]
        if asset_name not in self.assets:
            raise InvalidAssetName(
                f"'{asset_name}' is not valid, should be one of {self.assets}"
            )

        asset_info = self.input["assets"][asset_name]

        method_options: dict[str, Any] = {}
        reader_options: dict[str, Any] = {}
        if isinstance(asset, dict):
            # Indexes
            if indexes := asset.get("indexes"):
                method_options["indexes"] = indexes
            # Expression
            if expr := asset.get("expression"):
                method_options["expression"] = expr
            # Bands
            if bands := asset.get("bands"):
                stac_bands = asset_info.get("bands") or asset_info.get("eo:bands")
                if not stac_bands:
                    raise ValueError(
                        "Asset does not have 'bands' metadata, unable to use 'bands' option"
                    )

                # There is no standard for precedence between 'eo:common_name' and 'name'
                # in STAC specification, so we will use 'eo:common_name' if it exists,
                # otherwise fallback to 'name', and if not exist use the band index as last resource.
                common_to_variable = {
                    b.get("eo:common_name")
                    or b.get("common_name")
                    or b.get("name")
                    or str(ix): ix
                    for ix, b in enumerate(stac_bands, 1)
                }
                band_indexes: list[int] = []
                for b in bands:
                    if idx := common_to_variable.get(b):
                        band_indexes.append(idx)
                    else:
                        raise ValueError(
                            f"Band '{b}' not found in asset metadata, unable to use 'bands' option"
                        )

                    method_options["indexes"] = band_indexes

        info = AssetInfo(
            url=asset_info["href"],
            name=asset_name,
            media_type=asset_info.get("type"),
            reader_options=reader_options,
            method_options=method_options,
        )

        if STAC_ALTERNATE_KEY and "alternate" in asset_info:
            if alternate := asset_info["alternate"].get(STAC_ALTERNATE_KEY):
                info["url"] = alternate["href"]

        if header_size := asset_info.get("file:header_size"):
            info.setdefault("env", {})["GDAL_INGESTED_BYTES_AT_OPEN"] = header_size

        if (
            bands := asset_info.get("raster:bands")
        ) and "expression" not in method_options:
            stats = [
                (b["statistics"]["minimum"], b["statistics"]["maximum"])
                for b in bands
                if {"minimum", "maximum"}.issubset(b.get("statistics", {}))
            ]
            if len(stats) == len(bands):
                info["dataset_statistics"] = stats

        return apply_asset_env_hook(info, self.auth_token)
