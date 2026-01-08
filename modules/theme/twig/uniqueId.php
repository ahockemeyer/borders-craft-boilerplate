<?php

namespace modules\theme\twig;

use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

class uniqueId extends AbstractExtension
{
    public function getFunctions(): array
    {
        return [new TwigFunction("uniqueId", 'uniqid')];
    }
}
