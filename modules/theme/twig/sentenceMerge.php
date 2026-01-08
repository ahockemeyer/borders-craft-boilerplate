<?php
namespace modules\theme\twig;

use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

class sentenceMerge extends AbstractExtension
{
    public function getFunctions(): array
    {
        return [new TwigFunction("sentenceMerge", [$this, "sentenceMerge"])];
    }

    // Create sentences out of multiple text fields
    public function sentenceMerge($items)
    {
        $sentences = "";

        foreach ($items as $item) {
            if ($item == "" or $item == null) {
                continue;
            }

            $item = str_replace("<", " <", $item); // add whitespace for every tag
            $item = strip_tags($item); // remove html tags
            $item = html_entity_decode($item); // fixes &amp; to & and similar
            $item = preg_replace("/\s+/", " ", $item); // remove multiple whitespaces
            $item = trim($item); // remove leading and trailing whitespaces
            $item = ucfirst($item); // capitalize first letter

            if ($sentences == "") {
                $sentences .= $item;

                continue;
            }

            $sentences .= ". " . $item;
        }

        return $sentences;
    }
}
