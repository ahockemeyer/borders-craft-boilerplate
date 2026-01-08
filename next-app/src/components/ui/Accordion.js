import { cn } from "@/utilities/cn";

export function Accordion({ children, className, ...props }) {
  return (
    <div
      className={cn(
        "pointer-events-none grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 will-change-[grid-template-rows,opacity] aria-expanded:pointer-events-auto aria-expanded:grid-rows-[1fr] aria-expanded:opacity-100 group-aria-expanded:pointer-events-auto group-aria-expanded:grid-rows-[1fr] group-aria-expanded:opacity-100",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function AccordionContent({ children, className, ...props }) {
  return (
    <div className={cn("min-h-0 overflow-hidden", className)} {...props}>
      {children}
    </div>
  );
}
