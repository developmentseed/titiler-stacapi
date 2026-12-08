"""API settings."""

from typing import Optional

from pydantic import Field, ImportString, field_validator, model_validator
from pydantic_settings import BaseSettings
from typing_extensions import Annotated


class ApiSettings(BaseSettings):
    """API settings"""

    name: str = "titiler-stacapi"
    cors_origins: str = "*"
    cachecontrol: str = "public, max-age=3600"
    root_path: str = ""
    debug: bool = False
    template_directory: Optional[str] = None
    metrics_enabled: bool = False

    model_config = {
        "env_prefix": "TITILER_STACAPI_API_",
        "env_file": ".env",
        "extra": "ignore",
    }

    @field_validator("cors_origins")
    def parse_cors_origin(cls, v):
        """Parse CORS origins."""
        return [origin.strip() for origin in v.split(",")]


class CacheSettings(BaseSettings):
    """Cache settings"""

    # TTL of the cache in seconds
    ttl: int = 300

    # Maximum size of the cache in Number of element
    maxsize: int = 512

    # Whether or not caching is enabled
    disable: bool = False

    model_config = {
        "env_prefix": "TITILER_STACAPI_CACHE_",
        "env_file": ".env",
        "extra": "ignore",
    }

    @model_validator(mode="after")
    def check_enable(self):
        """Check if cache is disabled."""
        if self.disable:
            self.ttl = 0
            self.maxsize = 0

        return self


class RetrySettings(BaseSettings):
    """Retry settings"""

    # Total number of retries to allow.
    retry: Annotated[int, Field(ge=0)] = 3

    # A backoff factor to apply between attempts after the second try
    retry_factor: Annotated[float, Field(ge=0.0)] = 0.0

    model_config = {
        "env_prefix": "TITILER_STACAPI_API_",
        "env_file": ".env",
        "extra": "ignore",
    }


class STACAPISettings(BaseSettings):
    """STAC API settings"""

    stac_api_url: str

    model_config = {
        "env_prefix": "TITILER_STACAPI_",
        "env_file": ".env",
        "extra": "ignore",
    }


class AuthSettings(BaseSettings):
    """Authentication settings (all opt-in)."""

    # Forward the request's `Authorization` header to the STAC API
    forward_auth: bool = False

    # Import path (`module:function`) of a `hook(href, token) -> dict` returning
    # GDAL/rasterio environment options for each asset
    asset_env_hook: Optional[ImportString] = None

    model_config = {
        "env_prefix": "TITILER_STACAPI_",
        "env_file": ".env",
        "extra": "ignore",
    }


class ItemsSettings(BaseSettings):
    """STAC API Items settings"""

    max_items: int = 100
    items_per_page: int = 10

    model_config = {
        "env_prefix": "TITILER_STACAPI_",
        "env_file": ".env",
        "extra": "ignore",
    }
