import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./[handle]/loading.module.css";

export default function CollectionsHubLoading() {
  return (
    <div className={styles.collectionSkeleton} aria-label="Loading collections...">
      <div className={styles.header}>
        <Skeleton width="120px" height="12px" variant="pill" />
        <Skeleton width="240px" height="32px" />
        <Skeleton width="420px" height="14px" />
      </div>

      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Skeleton width="100%" height="auto" style={{ aspectRatio: "4/5", borderRadius: "10px" }} />
            <Skeleton width="60%" height="16px" />
            <Skeleton width="40%" height="12px" />
          </div>
        ))}
      </div>
    </div>
  );
}
