import { cn } from "@/utilities/cn";
import { cva } from "class-variance-authority";

const styles = cva(
  ["mx-auto", "w-[min(var(--container-width),100%-var(--container-gutter)*2)]"],
  {
    variants: {
      size: {
        base: [""],
        fluid: ["[--container-width:100%]"],
      },
      gutter: {
        base: [""],
        none: ["[--container-gutter:0rem]"],
      },
    },
    defaultVariants: {
      size: "base",
      gutter: "base",
    },
  },
);

export default function Container({
  children,
  className = null,
  size,
  gutter,
  ...props
}) {
  return (
    <div className={cn(styles({ size, gutter }), className)} {...props}>
      {children}
    </div>
  );
}
