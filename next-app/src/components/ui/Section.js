import { cn } from "@/utilities/cn";
import { cva } from "class-variance-authority";

const styles = cva(["w-full"], {
  variants: {
    spacing: {
      none: [""],
      custom: [""],
      sm: ["pt-6", "pb-6", "lg:pt-8", "lg:pb-8"],
      md: ["pt-8", "pb-8", "lg:pt-14", "lg:pb-14"],
      lg: ["pt-12", "pb-12", "lg:pt-20", "lg:pb-20"],
      xl: ["pt-12", "pb-12", "lg:pt-28", "lg:pb-28"],
    },
  },
  defaultVariants: {
    spacing: "md",
  },
});

export default function Section({
  children,
  className = null,
  spacing,
  ...props
}) {
  return (
    <section className={cn(styles({ spacing }), className)} {...props}>
      {children}
    </section>
  );
}
