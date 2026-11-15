import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Legal & Policy Skeletal Loading State
 * Matches page.module.css policyLayout, container, header, and content prose blocks.
 */
export default function PolicyLoading() {
  return (
    <main className={styles.policyLayout} aria-label="Loading policy document...">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="340px" height="38px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="180px" height="16px" />
          </div>
        </div>

        {/* Content Prose */}
        <div className={styles.content}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
            <Skeleton width="100%" height="16px" />
            <Skeleton width="98%" height="16px" />
            <Skeleton width="94%" height="16px" />
            <Skeleton width="88%" height="16px" />
          </div>

          <div style={{ marginBottom: "16px" }}>
            <Skeleton width="220px" height="26px" />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Skeleton width="100%" height="16px" />
            <Skeleton width="96%" height="16px" />
            <Skeleton width="90%" height="16px" />
          </div>
        </div>
      </div>
    </main>
  );
}
