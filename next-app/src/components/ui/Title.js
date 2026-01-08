import { cn } from "@/utilities/cn";
import { cva } from "class-variance-authority";

const styles = cva(["w-fit text-pretty first:mt-0 last:mb-0"], {
  variants: {
    size: {
      custom: "",
    },
  },
  defaultVariants: {
    size: "custom",
  },
});

export default function Title({
  className = null,
  tag = "h2",
  size,
  title = null,
  ...props
}) {
  const HeadingTag = tag;

  if (!title) {
    return null;
  }

  title = title.replace(/\n/g, "</br>");
  title = title.replace(/™/g, "<sup>™</sup>");

  return (
    <HeadingTag
      className={cn(styles({ size }), className)}
      dangerouslySetInnerHTML={{ __html: title }}
      {...props}
    />
  );
}
