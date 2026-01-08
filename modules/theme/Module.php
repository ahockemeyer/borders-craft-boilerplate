<?php

namespace modules\theme;

use Craft;
use yii\base\Module as BaseModule;

use craft\events\RegisterGqlDirectivesEvent;
use craft\services\Gql;
use yii\base\Event;

/**
 * theme module
 *
 * @method static Module getInstance()
 */
class Module extends BaseModule
{
    public function init(): void
    {
        Craft::setAlias("@modules/theme", __DIR__);

        // Set the controllerNamespace based on whether this is a console or web request
        if (Craft::$app->request->isConsoleRequest) {
            $this->controllerNamespace = 'modules\\theme\\console\\controllers';
        } else {
            $this->controllerNamespace = 'modules\\theme\\controllers';
        }

        parent::init();

        if (Craft::$app->getRequest()->getIsSiteRequest()) {
            Craft::$app->getView()->registerTwigExtension(new twig\cn());
            Craft::$app->getView()->registerTwigExtension(new twig\uniqueId());
            Craft::$app->getView()->registerTwigExtension(new twig\sentenceMerge());
            Craft::$app->getView()->registerTwigExtension(new twig\LinkFieldHelpers());
        }

        // Defer most setup tasks until Craft is fully initialized
        Craft::$app->onInit(function () {
            $this->attachEventHandlers();
            // ...
        });
    }

    private function attachEventHandlers(): void
    {
        // Register event handlers here ...
        // (see https://craftcms.com/docs/5.x/extend/events.html to get started)

        Event::on(Gql::class, Gql::EVENT_REGISTER_GQL_DIRECTIVES, function (RegisterGqlDirectivesEvent $event) {
            $event->directives[] = \modules\theme\gql\directives\RichtextSummary::class;
        });
    }
}
