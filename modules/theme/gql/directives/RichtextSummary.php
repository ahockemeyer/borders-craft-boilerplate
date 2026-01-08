<?php

namespace modules\theme\gql\directives;

use craft\gql\base\Directive;
use craft\gql\GqlEntityRegistry;
use GraphQL\Language\DirectiveLocation;
use GraphQL\Type\Definition\Directive as GqlDirective;
use GraphQL\Type\Definition\ResolveInfo;

class RichtextSummary extends Directive
{
    public static function create(): GqlDirective
    {
        if ($type = GqlEntityRegistry::getEntity(self::name())) {
            return $type;
        }

        $type = GqlEntityRegistry::createEntity(
            static::name(),
            new self([
                "name" => static::name(),
                "locations" => [DirectiveLocation::FIELD],
                "description" => "Format a rich text field as a summary",
                "args" => [],
            ])
        );

        return $type;
    }

    public static function name(): string
    {
        return "formatRichtext";
    }

    public static function apply(
        $source,
        $value,
        array $arguments,
        ResolveInfo $resolveInfo
    ): mixed {
        return self::formatRichtext((string) $value);
    }

    public static function truncate($text, $length = 200)
    {
        if ($length >= \strlen($text)) {
            return $text;
        }

        return preg_replace("/^(.{1,$length})(\s.*|$)/s", '\\1...', $text);
    }

    public static function formatRichtext($content)
    {
        if ($content == "") {
            return $content;
        }

        $content = str_replace("<", " <", $content); // add whitespace for every tag
        $content = strip_tags($content); // remove html tags
        $content = html_entity_decode($content); // fixes &amp; to & and similar
        $content = preg_replace("/\s+/", " ", $content); // remove multiple whitespaces
        $content = trim($content); // remove leading and trailing whitespaces
        $content = ucfirst($content); // capitalize first letter
        $content = self::truncate($content); // truncate

        return $content;
    }
}
