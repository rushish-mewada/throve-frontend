import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./loading.module.css";

/**
 * High-End PDP (Product Detail Page) Skeletal Loading State
 * Matches the exact 2-column luxury layout of the PDP.
 */
export default function ProductLoading() {
  return (
    <div className={styles.pdpSkeleton} aria-label="Loading product details...">
      {/* Breadcrumb shimmer */}
      <div className={styles.breadcrumbs}>
        <Skeleton width="48px" height="12px" variant="pill" />
        <Skeleton width="10px" height="12px" />
        <Skeleton width="64px" height="12px" variant="pill" />
        <Skeleton width="10px" height="12px" />
        <Skeleton width="140px" height="12px" variant="pill" />
      </div>

      <div className={styles.mainGrid}>
        {/* Left: Gallery Column */}
        <div className={styles.galleryCol}>
          <Skeleton className={styles.mainImage} height="auto" />
          <div className={styles.thumbsRow}>
            <Skeleton className={styles.thumbItem} height="auto" />
            <Skeleton className={styles.thumbItem} height="auto" />
            <Skeleton className={styles.thumbItem} height="auto" />
            <Skeleton className={styles.thumbItem} height="auto" />
          </div>
        </div>

        {/* Right: Product Info Column */}
        <div className={styles.infoCol}>
          <div className={styles.titleArea}>
            <Skeleton width="120px" height="13px" variant="pill" />
            <Skeleton width="88%" height="32px" />
            <Skeleton width="160px" height="24px" />
          </div>

          <div className={styles.descBlock}>
            <Skeleton width="100%" height="13px" />
            <Skeleton width="94%" height="13px" />
            <Skeleton width="72%" height="13px" />
          </div>

          {/* Color Swatch Shimmer */}
          <div className={styles.swatchGroup}>
            <Skeleton width="110px" height="12px" variant="pill" />
            <div className={styles.swatches}>
              <Skeleton className={styles.swatchCircle} variant="circle" />
              <Skeleton className={styles.swatchCircle} variant="circle" />
            </div>
          </div>

          {/* Size Selector Shimmer */}
          <div className={styles.sizeGroup}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Skeleton width="100px" height="12px" variant="pill" />
              <Skeleton width="84px" height="12px" variant="pill" />
            </div>
            <div className={styles.sizeList}>
              <Skeleton className={styles.sizePill} height="auto" />
              <Skeleton className={styles.sizePill} height="auto" />
              <Skeleton className={styles.sizePill} height="auto" />
            </div>
          </div>

          {/* Action CTAs Shimmer */}
          <div className={styles.actions}>
            <Skeleton className={styles.ctaBtn} height="auto" />
            <Skeleton className={styles.ctaBtn} height="auto" />
          </div>

          {/* Delivery Check Shimmer */}
          <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
        </div>
      </div>
    </div>
  );
}
