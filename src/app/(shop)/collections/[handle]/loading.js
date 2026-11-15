import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import styles from "./loading.module.css";

/**
 * Collection Page Skeletal Loading State
 * Matches CollectionHeader, Filter Bar, and 8-Card Responsive Product Grid.
 */
export default function CollectionLoading() {
  return (
    <div className={styles.collectionSkeleton} aria-label="Loading collection...">
      {/* Header Area */}
      <div className={styles.header}>
        <Skeleton width="180px" height="34px" />
        <Skeleton width="360px" height="14px" />
      </div>

      {/* Filter / Sort Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.filterPills}>
          <Skeleton width="90px" height="36px" variant="pill" />
          <Skeleton width="110px" height="36px" variant="pill" />
          <Skeleton width="96px" height="36px" variant="pill" />
        </div>
        <Skeleton width="130px" height="36px" variant="pill" />
      </div>

      {/* 8-Card Product Grid Skeleton */}
      <div className={styles.grid}>
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
