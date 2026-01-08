<?php
namespace modules\theme\twig;

use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;
use TailwindMerge\TailwindMerge;

class cn extends AbstractExtension
{
    private $tailwindMergeInstance;

    public function __construct()
    {
        $this->tailwindMergeInstance = TailwindMerge::instance();
    }

    public function getFunctions(): array
    {
        return [new TwigFunction("cn", [$this, "twMerge"])];
    }

    // Similar to shadcn's cn utility
    public function twMerge(...$classes)
    {
        return $this->tailwindMergeInstance->merge($classes);
    }
}
