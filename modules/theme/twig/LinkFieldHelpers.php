<?php

namespace modules\theme\twig;

use Twig\Extension\AbstractExtension;
use Twig\TwigFilter;
use Twig\TwigFunction;
use Twig\TwigTest;

class LinkFieldHelpers extends AbstractExtension
{
    public function getTests(): array
    {
        return [
            new TwigTest('validLinkField', [$this, 'isValidLinkField']),
        ];
    }

    public function getFunctions(): array
    {
        return [
            new TwigFunction('isValidLinkField', [$this, 'isValidLinkField']),
        ];
    }

    public function getFilters(): array
    {
        return [
            // Usage: (array|iterable|ElementQuery|Collection|…)|filterValidLinks('linkField')
            new TwigFilter('filterValidLinks', [$this, 'filterValidLinks']),
        ];
    }

    /**
     * Core rule: element is enabled (or missing) AND url exists
     */
    public function isValidLinkField($linkField): bool
    {
        if (!$linkField || !is_object($linkField) || $linkField::class !== \craft\fields\data\LinkData::class) {
            return false;
        }

        // Try to read URL consistently across LinkField types
        $url = null;
        if (isset($linkField->url)) {
            $url = $linkField->url;
        } elseif (method_exists($linkField, 'getUrl')) {
            $url = $linkField->getUrl();
        }

        if (!$url) {
            return false;
        }

        // Optional element check (for Entry link type)
        $element = null;
        if (isset($linkField->element)) {
            $element = $linkField->element;
        } elseif (method_exists($linkField, 'getElement')) {
            $element = $linkField->getElement();
        }

        // If there is a related element, require it to be enabled.
        // Deleted entries pass this check, but they do not pass the URL check above.
        if ($element) {
            if (isset($element->enabled)) {
                if (!$element->enabled) {
                    return false;
                }
            } elseif (method_exists($element, 'getStatus')) {
                if ($element->getStatus() !== 'live') {
                    return false;
                }
            }
        }

        return true;
    }

    /**
     * Filter a collection/iterable to only items with valid LinkField.
     * - Useful for the 'links' matrix field and similar
     *
     * @param iterable $items
     * @param string|callable|null $resolver
     *   - string: handle/key on each item that returns the link field (e.g. 'linkField')
     *   - callable: function($item) { return $item->linkField; }
     *   - null: treat the item itself as the link field (returned as array)
     *
     * @return array Filtered array preserving original order.
     */
    public function filterValidLinks($items, $resolver = null): array
    {
        // Normalize to array for Twig friendliness
        $array = [];
        if (is_array($items)) {
            $array = $items;
        } elseif ($items instanceof \Traversable) {
            foreach ($items as $item) {
                $array[] = $item;
            }
        } elseif ($items) {
            $array = [$items];
        }

        $out = [];
        foreach ($array as $item) {
            $linkField = $this->resolveLinkField($item, $resolver);
            if ($this->isValidLinkField($linkField)) {
                $out[] = $item;
            }
        }

        return $out;
    }

    /**
     * Resolve link field from an item based on resolver.
     *
     * @param mixed $item
     * @param string|callable|null $resolver
     * @return mixed
     */
    private function resolveLinkField($item, $resolver)
    {
        if (is_callable($resolver)) {
            return $resolver($item);
        }

        if (is_string($resolver) && $resolver !== '') {
            // Support both object property and array key access
            if (is_object($item) && isset($item->{$resolver})) {
                return $item->{$resolver};
            }
            if (is_array($item) && array_key_exists($resolver, $item)) {
                return $item[$resolver];
            }
            // Handle Matrix blocks/entry elements where fields are accessed as properties
            if (is_object($item) && method_exists($item, '__isset') && isset($item->{$resolver})) {
                return $item->{$resolver};
            }
        }

        // If no resolver, assume the item itself is the link field value
        return $item;
    }
}
