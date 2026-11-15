import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import styles from "../collections/[handle]/loading.module.css";

export default function SearchLoading() {
  return (
    <div className={styles.collectionSkeleton} aria-label="Searching catalog...">
      <div className={styles.header}>
        <Skeleton width="220px" height="32px" />
        <Skeleton width="120px" height="14px" />
      </div>

      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
