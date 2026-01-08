<?php

/**
 * General Configuration
 *
 * All of your system's general configuration settings go in here. You can see a
 * list of the available settings in vendor/craftcms/cms/src/config/GeneralConfig.php.
 *
 * @see \craft\config\GeneralConfig
 */

use craft\config\GeneralConfig;
use craft\helpers\App;

return GeneralConfig::create()
    // Set the default week start day for date pickers (0 = Sunday, 1 = Monday, etc.)
    ->defaultWeekStartDay(0)
    // Prevent generated URLs from including "index.php"
    ->omitScriptNameInUrls()
    // Enable Dev Mode (see https://craftcms.com/guides/what-dev-mode-does)
    ->devMode(App::env("DEV_MODE") ?? false)
    // Preload Single entries as Twig variables
    ->preloadSingles()
    // Allow administrative changes
    ->allowAdminChanges(App::env("ALLOW_ADMIN_CHANGES") ?? false)
    // Disallow robots
    ->disallowRobots(App::env("DISALLOW_ROBOTS") ?? false)
    // Prevent user enumeration attacks
    ->preventUserEnumeration()
    // Template Cache
    ->enableTemplateCaching(App::env("ENABLE_TEMPLATE_CACHE") ?? true)
    // Email as username
    ->useEmailAsUsername(true)
    // Upsacle images if smaller than requested
    ->upscaleImages(false)
    // Default image transform quality
    ->defaultImageQuality(100)
    // generate transforms before page load
    ->generateTransformsBeforePageLoad(App::env("CRAFT_ENVIRONMENT") === "production" ? true : false)
    // run queue automatically
    ->runQueueAutomatically(App::env("DEV_MODE") ?? false)
    // The path within the templates folder where element partial templates will live.
    ->partialTemplatesPath('_/parts')
    // The prefix that should be prepended to HTTP error status codes when determining the path to look for an error’s template.
    ->errorTemplatePrefix('_/errors/')
    // number of backups to keep
    ->maxBackups(10)
    // number of entry revisions to keep
    ->maxRevisions(25)

    // Headless Settings

    // Headless mode
    ->headlessMode(false)
    // Custom Control Panel URL
    ->baseCpUrl(App::env("CRAFT_CP_URL"))
    // Cookie domain
    ->defaultCookieDomain(App::env("CRAFT_DEFAULT_COOKIE_DOMAIN") ?? null)
    // Csrf Protection
    ->enableCsrfProtection(true)
    // Set the @webroot alias so the clear-caches command knows where to find CP resources
    ->aliases([
        "@webroot" => dirname(__DIR__) . "/public",
        "@previewBaseUrl" => App::env("PREVIEW_BASE_URL"),
    ]);
