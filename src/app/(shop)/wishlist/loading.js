import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import styles from "../collections/[handle]/loading.module.css";

export default function WishlistLoading() {
  return (
    <div className={styles.collectionSkeleton} aria-label="Loading your saved pieces...">
      <div className={styles.header}>
        <Skeleton width="160px" height="12px" variant="pill" />
        <Skeleton width="200px" height="32px" />
        <Skeleton width="340px" height="14px" />
      </div>

      <div className={styles.grid}>
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
      </div>
    </div>
  );
}
