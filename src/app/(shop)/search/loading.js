import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Search Results Skeletal Loading State
 * Matches page.module.css searchLayout, header, toolbar, and 4-column productGrid.
 */
export default function SearchLoading() {
  return (
    <main className={styles.searchLayout} aria-label="Searching catalog...">
      {/* Header */}
      <div className={styles.header}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
          <Skeleton width="300px" height="38px" />
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Skeleton width="130px" height="16px" />
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.gridContainer}>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <div className={styles.filtersBtn} style={{ pointerEvents: "none" }}>
              <Skeleton width="85px" height="20px" />
            </div>
            <div className={styles.sortDropdown}>
              <Skeleton width="130px" height="32px" style={{ borderRadius: "4px" }} />
            </div>
          </div>

          {/* Product Grid */}
          <div className={styles.productGrid}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
