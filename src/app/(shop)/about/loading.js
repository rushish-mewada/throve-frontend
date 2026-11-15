import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect About/Story Page Skeletal Loading State
 * Matches page.module.css heroSection and 1fr/1fr storySection grid.
 */
export default function AboutLoading() {
  return (
    <main className={styles.aboutLayout} aria-label="Loading atelier story...">
      {/* Hero Section */}
      <div className={styles.heroSection} style={{ background: "#1c1917" }}>
        <div className={styles.heroContent} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <Skeleton width="480px" height="48px" />
          <Skeleton width="340px" height="22px" />
        </div>
      </div>

      {/* Story Container */}
      <div className={styles.container}>
        <div className={styles.storySection}>
          <div className={styles.textContent}>
            <div style={{ marginBottom: "28px" }}>
              <Skeleton width="220px" height="38px" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "32px" }}>
              <Skeleton width="100%" height="16px" />
              <Skeleton width="96%" height="16px" />
              <Skeleton width="92%" height="16px" />
              <Skeleton width="98%" height="16px" />
              <Skeleton width="88%" height="16px" />
            </div>
            <Skeleton width="200px" height="46px" style={{ borderRadius: "4px" }} />
          </div>

          <div className={styles.imageContent} style={{ aspectRatio: "4/5", background: "#f5f5f4", borderRadius: "12px", overflow: "hidden" }}>
            <Skeleton width="100%" height="100%" />
          </div>
        </div>
      </div>
    </main>
  );
}
