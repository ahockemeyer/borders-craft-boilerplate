import { cn } from "@/utilities/cn";
import Link from "next/link";

const typePrefix = "verbb\\hyper\\links\\";
// User and Formie types aren't really links
// Not tested for Product/Shopify Product/Variant types
const enabledTypes = [
  "Asset",
  "Category",
  "Custom",
  "Email",
  "Embed",
  "Entry",
  "Phone",
  "Site",
  "Url",
];

export default function HyperLink({
  children,
  link = {},
  showText = true,
  textRight = false,
  className = null,
  ...props
}) {
  // don't show empty links
  if (!isHyperLink(link)) {
    return null;
  }

  // if passed as an array get the first link
  if (Array.isArray(link)) {
    link = link?.[0] ?? {};
  }

  const text = link?.text ?? null;

  return (
    <Link
      href={link?.url}
      target={link?.target}
      title={link?.title}
      aria-label={link?.ariaLabel ?? !showText ? text : null}
      className={cn(className, link?.classes) || null}
      {...props}
    >
      {!textRight && showText && text}
      {children}
      {textRight && showText && text}
    </Link>
  );
}

// Check if the hyper link is empty
// Can be used to wrap with <li> for example
export function isHyperLink(link = {}) {
  // if passed as an array get the first link
  if (Array.isArray(link)) {
    link = link?.[0] ?? {};
  }

  const url = link?.url ?? null;
  const isEmpty = link?.isEmpty ?? true;
  const isElement = link?.isElement ?? false;
  const type = link?.type?.split(typePrefix)?.[1] ?? null;

  // don't show untested/disabled types
  if (!type || !enabledTypes.includes(type)) {
    return false;
  }

  // don't show empty links
  if (isEmpty || !url) {
    return false;
  }

  // don't show disabled/deleted elements
  if (isElement && link?.element?.enabled !== true) {
    return false;
  }

  return true;
}
