import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={styles.container} aria-label="Loading page content...">
      {/* Hero / Banner Skeleton */}
      <Skeleton className={styles.heroBar} height="auto" />

      {/* Section Header Shimmer */}
      <div className={styles.sectionHeader}>
        <Skeleton width="140px" height="13px" variant="pill" />
        <Skeleton width="280px" height="28px" />
      </div>

      {/* Responsive Product Grid Skeletons */}
      <div className={styles.grid}>
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
      </div>
    </div>
  );
}
