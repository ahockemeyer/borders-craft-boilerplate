<?php

use craft\helpers\App;

return [
    "cachingEnabled" => App::env("BLITZ_CACHING_ENABLED") ?? false,
    "hintsEnabled" => App::env("CRAFT_ENVIRONMENT") === "dev",
];
