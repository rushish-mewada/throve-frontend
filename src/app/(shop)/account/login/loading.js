import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Login Skeletal Loading State
 * Matches page.module.css authLayout (2-col desktop split with imageCol & formCol).
 */
export default function LoginLoading() {
  return (
    <main className={styles.authLayout} aria-label="Loading sign-in...">
      {/* Left Column: Brand Editorial Image */}
      <div className={styles.imageCol}>
        <Skeleton width="100%" height="100%" />
      </div>

      {/* Right Column: Form Container */}
      <div className={styles.formCol}>
        <div className={styles.formContainer}>
          <div className={styles.header}>
            <div style={{ marginBottom: "12px" }}>
              <Skeleton width="220px" height="42px" />
            </div>
            <Skeleton width="320px" height="16px" />
          </div>

          <div className={styles.form}>
            <div className={styles.inputGroup}>
              <div style={{ marginBottom: "6px" }}>
                <Skeleton width="120px" height="14px" />
              </div>
              <Skeleton width="100%" height="48px" style={{ borderRadius: "4px" }} />
            </div>

            <Skeleton width="100%" height="52px" style={{ borderRadius: "4px", marginTop: "12px" }} />
          </div>
        </div>
      </div>
    </main>
  );
}
