import Skeleton from "@/components/ui/Skeleton/Skeleton";
import pageStyles from "./page.module.css";
import gridStyles from "./_components/WishlistGrid/WishlistGrid.module.css";

/**
 * Pixel-Perfect Wishlist Skeletal Loading State
 * Matches page.module.css header and WishlistGrid.module.css 4-column card grid.
 */
export default function WishlistLoading() {
  return (
    <main className={pageStyles.wishlistPage} aria-label="Loading your saved pieces...">
      <div className={pageStyles.container}>
        {/* Header */}
        <div className={pageStyles.header}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
            <Skeleton width="170px" height="12px" variant="pill" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="230px" height="34px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="460px" height="14px" />
          </div>
        </div>

        {/* Wishlist Grid */}
        <div className={gridStyles.wrapper}>
          <div className={gridStyles.countBar}>
            <Skeleton width="110px" height="14px" />
          </div>

          <div className={gridStyles.grid}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className={gridStyles.card}>
                <div className={gridStyles.imageContainer}>
                  <Skeleton width="100%" height="100%" />
                  <div className={gridStyles.removeBtn} style={{ pointerEvents: "none" }}>
                    <Skeleton width="14px" height="14px" variant="circle" />
                  </div>
                </div>

                <div className={gridStyles.details}>
                  <div style={{ marginBottom: "4px" }}>
                    <Skeleton width="60px" height="11px" />
                  </div>
                  <div style={{ marginBottom: "8px" }}>
                    <Skeleton width="90%" height="15px" />
                  </div>
                  <div className={gridStyles.priceRow}>
                    <Skeleton width="75px" height="16px" />
                    <Skeleton width="55px" height="13px" />
                  </div>
                  <div className={gridStyles.metaRow}>
                    <Skeleton width="50px" height="18px" variant="pill" />
                  </div>
                  <Skeleton width="100%" height="38px" style={{ borderRadius: "2px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
