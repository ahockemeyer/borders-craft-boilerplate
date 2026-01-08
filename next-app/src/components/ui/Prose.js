import { cn } from "@/utilities/cn";
import { cva } from "class-variance-authority";

const styles = cva(["prose first:mt-0 last:mb-0"], {
  variants: {
    width: {
      normal: [""],
      full: ["max-w-full"],
    },
    size: {
      custom: [""],
    },
  },
  defaultVariants: {
    width: "full",
    size: "custom",
  },
});

export default function Prose({
  content = null,
  className = null,
  width,
  size,
  ...props
}) {
  if (!content) {
    return null;
  }

  return (
    <div
      className={cn(styles({ width, size }), className)}
      dangerouslySetInnerHTML={{ __html: content }}
      {...props}
    />
  );
}
