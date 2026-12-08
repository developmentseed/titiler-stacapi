

## Built-in settings

Two opt-in settings; with both unset nothing changes.

`TITILER_STACAPI_FORWARD_AUTH=TRUE` forwards the request's `Authorization` header
to every STAC API call (Item, Collection and OGC endpoints). Cached STAC results
are kept per header. As tiles now depend on the user, also set
`TITILER_STACAPI_API_CACHECONTROL="private, no-store"`.

`TITILER_STACAPI_ASSET_ENV_HOOK=my_package.auth:asset_env` calls
`asset_env(href, token) -> dict` for each asset read, with the request's bearer
token (`None` if anonymous), and merges the result into the GDAL environment.
It may return `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` (no `boto3` needed).
Raise a `fastapi.HTTPException` to reject the request with its status code: do
this rather than relying on the storage, whose refusals become `500` errors.

```python
from fastapi import HTTPException


def asset_env(href: str, token: str | None) -> dict:
    if not href.startswith("s3://protected-bucket/"):
        return {}
    if token is None:
        raise HTTPException(401, "Authentication required")
    credentials = exchange_token_for_s3_credentials(token)  # your logic
    if credentials is None:
        raise HTTPException(403, "Access denied")

    return {
        "AWS_ACCESS_KEY_ID": credentials["access_key_id"],
        "AWS_SECRET_ACCESS_KEY": credentials["secret_access_key"],
        # Required with per-user credentials, see below
        "CPL_VSIL_CURL_NON_CACHED": "/vsis3/protected-bucket/",
        "VSI_CACHE": "FALSE",
    }
```

!!! warning

    GDAL caches file content process-wide. With per-user credentials the hook
    **must** return `CPL_VSIL_CURL_NON_CACHED=/vsis3/<bucket>/` (`:`-separated
    for several buckets) and `VSI_CACHE=FALSE`, otherwise once one user has read
    a file, others get it from the cache whatever their credentials.

Custom applications must register the dependency which captures the token:
`FastAPI(dependencies=[Depends(titiler.stacapi.dependencies.AuthTokenParams)])`.

## Custom application

Goal: add `Authentication` forwarding to the `/wmts` endpoints

requirements: titiler.stacapi


```python
"""TiTiler+stacapi FastAPI application."""

from dataclasses import dataclass, field

from fastapi import Depends, FastAPI
from fastapi.security import APIKeyHeader
from starlette.middleware.cors import CORSMiddleware
from starlette.requests import Request
from typing_extensions import Annotated

import morecantile
from titiler.core.dependencies import DefaultDependency
from titiler.core.errors import DEFAULT_STATUS_CODES, add_exception_handlers
from titiler.core.middleware import CacheControlMiddleware
from titiler.mosaic.errors import MOSAIC_STATUS_CODES
from titiler.stacapi import __version__ as titiler_stacapi_version
from titiler.stacapi.dependencies import APIParams
from titiler.stacapi.factory import OGCEndpointsFactory
from titiler.stacapi.settings import ApiSettings, STACAPISettings

settings = ApiSettings()
stacapi_config = STACAPISettings()


header_scheme = APIKeyHeader(name="Authorization", description="STAC API Authorization")


@dataclass(init=False)
class BackendParams(DefaultDependency):
    """backend parameters."""

    api_params: APIParams = field(init=False)

    def __init__(self, request: Request, token: Annotated[str, Depends(header_scheme)]):
        """Initialize BackendParams

        Note: Because we don't want `api_params` to appear in the documentation we use a dataclass with a custom `__init__` method.
        FastAPI will use the `__init__` method but will exclude Request in the documentation making `api_params` an invisible dependency.
        """
        self.api_params = APIParams(
            url=request.app.state.stac_url,
            headers={"Authorization": token},
        )


app = FastAPI(
    title=settings.name,
    openapi_url="/api",
    docs_url="/api.html",
    description="""Connect titiler to STAC APIs.""",
    version=titiler_stacapi_version,
    root_path=settings.root_path,
)

# We store the STAC API url in the application state
app.state.stac_url = stacapi_config.stac_api_url

add_exception_handlers(app, DEFAULT_STATUS_CODES)
add_exception_handlers(app, MOSAIC_STATUS_CODES)

# Set all CORS enabled origins
if settings.cors_origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["GET"],
        allow_headers=["*"],
    )

app.add_middleware(CacheControlMiddleware, cachecontrol=settings.cachecontrol)

webmerc = morecantile.tms.get("WebMercatorQuad").model_dump()
webmerc["id"] = "EPSG3857"
supported_tms = morecantile.TileMatrixSets(
    {"EPSG3857": morecantile.TileMatrixSet.model_validate(webmerc)}
)

###############################################################################
# OGC WMTS Endpoints
wmts = OGCEndpointsFactory(
    backend_dependency=BackendParams,
    supported_tms=supported_tms,
)

app.include_router(wmts.router, tags=["Web Map Tile Service"])
```
