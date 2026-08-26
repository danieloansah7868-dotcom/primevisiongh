type QuietImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
};

/**
 * An <img> that fails quietly: if the file cannot be loaded, it hides itself
 * and leaves the parent's stone/charcoal block showing instead of a
 * broken-image icon. Layout is unaffected.
 */
export function QuietImage({
  src,
  alt,
  className,
  width,
  height,
  loading,
  fetchPriority,
}: QuietImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}
