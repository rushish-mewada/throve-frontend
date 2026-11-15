import styles from "./Skeleton.module.css";

/**
 * Universal Luxury Skeleton Primitive
 *
 * @param {Object} props
 * @param {string|number} [props.width] - e.g. "100%", "240px", 240
 * @param {string|number} [props.height] - e.g. "16px", "100%", 24
 * @param {"box"|"circle"|"pill"} [props.variant]
 * @param {string} [props.className]
 * @param {Object} [props.style]
 */
export default function Skeleton({
  width = "100%",
  height = "16px",
  variant = "box",
  className = "",
  style = {},
  ...rest
}) {
  const variantClass =
    variant === "circle"
      ? styles.circle
      : variant === "pill"
      ? styles.pill
      : "";

  return (
    <span
      className={`${styles.skeleton} ${variantClass} ${className}`.trim()}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
        ...style,
      }}
      aria-hidden="true"
      {...rest}
    />
  );
}
