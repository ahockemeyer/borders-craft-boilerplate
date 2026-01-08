<?php

use craft\helpers\App;

return [
    "checkDevServer" => (bool) App::env("VITE_USE_DEV_SERVER"),
    "devServerInternal" => "http://localhost:5173",
    "devServerPublic" => Craft::getAlias("@web") . ":5173",
    "errorEntry" => "src/js/app.js",
    "manifestPath" => Craft::getAlias("@webroot") . "/dist/.vite/manifest.json",
    "serverPublic" => Craft::getAlias("@web") . "/dist/",
    "useDevServer" => (bool) App::env("VITE_USE_DEV_SERVER"),
];
