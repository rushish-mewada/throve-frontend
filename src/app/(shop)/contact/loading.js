import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Contact Us Skeletal Loading State
 * Matches page.module.css contactLayout and 1fr/1.2fr infoCol & formCol grid.
 */
export default function ContactLoading() {
  return (
    <main className={styles.contactLayout} aria-label="Loading contact details...">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="260px" height="38px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="380px" height="16px" />
          </div>
        </div>

        {/* Content: Info Col + Form Col */}
        <div className={styles.content}>
          <div className={styles.infoCol}>
            <div style={{ marginBottom: "16px" }}>
              <Skeleton width="180px" height="24px" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "40px" }}>
              <Skeleton width="95%" height="15px" />
              <Skeleton width="80%" height="15px" />
            </div>

            <div className={styles.contactDetails}>
              {[1, 2, 3].map((idx) => (
                <div key={idx} style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <Skeleton width="44px" height="44px" variant="circle" />
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <Skeleton width="110px" height="14px" />
                    <Skeleton width="160px" height="13px" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formCol}>
            <div style={{ background: "#ffffff", padding: "36px", borderRadius: "12px", border: "1px solid #eaeaea", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <Skeleton width="90px" height="14px" style={{ marginBottom: "8px" }} />
                <Skeleton width="100%" height="48px" style={{ borderRadius: "6px" }} />
              </div>
              <div>
                <Skeleton width="90px" height="14px" style={{ marginBottom: "8px" }} />
                <Skeleton width="100%" height="48px" style={{ borderRadius: "6px" }} />
              </div>
              <div>
                <Skeleton width="90px" height="14px" style={{ marginBottom: "8px" }} />
                <Skeleton width="100%" height="110px" style={{ borderRadius: "6px" }} />
              </div>
              <Skeleton width="100%" height="50px" style={{ borderRadius: "6px", marginTop: "8px" }} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
