import Image from "next/image";

export default function Picture({ image, blur = true, ...props }) {
  if (image?.length === 1) {
    image = image?.[0];
  }

  if (!isPicture(image)) {
    return null;
  }

  const hasBlur =
    blur &&
    blur?.blurDataURL &&
    !image?.blurDataURL?.toLowerCase()?.includes("unsupported") &&
    !isSmall;

  return (
    <Image
      src={image.url}
      width={image?.width ?? null}
      height={image?.height ?? null}
      alt={image?.title ?? null}
      placeholder={hasBlur ? "blur" : "empty"}
      blurDataURL={hasBlur ? image.blurDataURL : null}
      {...props}
    />
  );
}

export function isPicture(image) {
  if (image?.length === 1) {
    image = image?.[0];
  }

  if (image?.kind === "image" && image?.url) {
    return true;
  }

  return false;
}
