import type { ImgHTMLAttributes, SyntheticEvent } from "react";

export const IMAGE_PLACEHOLDER = "/placeholder-project.svg";

type SafeImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string;
};

/**
 * Keep an unavailable remote or static image from leaving a broken card behind.
 * The fallback is applied only in the browser; missing images never interrupt SSR.
 */
export function SafeImage({ fallbackSrc = IMAGE_PLACEHOLDER, onError, ...props }: SafeImageProps) {
  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    onError?.(event);

    const image = event.currentTarget;
    if (image.dataset.fallbackApplied === "true") return;
    if (image.getAttribute("src") === fallbackSrc) return;

    image.dataset.fallbackApplied = "true";
    image.src = fallbackSrc;
  };

  return <img {...props} onError={handleError} />;
}
