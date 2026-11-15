import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Collections Hub Skeletal Loading State
 * Mirrors the exact 2-column collection cards with 16:9 aspect-ratio imageWrapper,
 * floating badge, colTitle, colSubtitle, and cta from page.module.css.
 */
export default function CollectionsHubLoading() {
  return (
    <main className={styles.collectionsPage} aria-label="Loading collections hub...">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
            <Skeleton width="180px" height="12px" variant="pill" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="280px" height="36px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="480px" height="15px" />
          </div>
        </div>

        {/* Collections Grid (2-column on desktop, 1-column on mobile) */}
        <div className={styles.grid}>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Skeleton width="100%" height="100%" />
                <div className={styles.badge} style={{ background: "rgba(17, 17, 17, 0.4)" }}>
                  <Skeleton width="60px" height="12px" variant="pill" />
                </div>
              </div>
              <div className={styles.cardContent}>
                <div style={{ marginBottom: "8px" }}>
                  <Skeleton width="70%" height="22px" />
                </div>
                <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <Skeleton width="95%" height="13px" />
                  <Skeleton width="80%" height="13px" />
                </div>
                <div className={styles.cta}>
                  <Skeleton width="100px" height="14px" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
