import Skeleton from "./Skeleton";
import styles from "./ProductCardSkeleton.module.css";

/**
 * Luxury Product Card Skeleton Loader
 * Exactly mirrors the 3:4 aspect ratio and proportions of ProductCard.
 */
export default function ProductCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <Skeleton className={styles.image} height="auto" />
      <div className={styles.content}>
        <div className={styles.metaRow}>
          <Skeleton width="60px" height="11px" variant="pill" />
          <Skeleton width="32px" height="11px" variant="pill" />
        </div>
        <Skeleton className={styles.titleLine} />
        <Skeleton className={styles.priceLine} />
      </div>
    </div>
  );
}
