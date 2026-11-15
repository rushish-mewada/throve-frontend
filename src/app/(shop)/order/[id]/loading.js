import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Order Confirmation & Details Skeletal Loading State
 * Matches page.module.css orderLayout, success header, and 1.5fr/1fr split content.
 */
export default function OrderConfirmationLoading() {
  return (
    <div className={styles.orderLayout} aria-label="Loading order details...">
      <div className={styles.container}>
        {/* Header Card */}
        <div className={styles.header}>
          <div className={styles.successIcon} style={{ background: "#f5f5f4" }}>
            <Skeleton width="40px" height="40px" variant="circle" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="340px" height="32px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
            <Skeleton width="260px" height="16px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="380px" height="14px" />
          </div>
        </div>

        {/* Content Grid (1.5fr / 1fr) */}
        <div className={styles.content}>
          {/* Left Column: Items & Tracking */}
          <div className={styles.leftCol}>
            {/* Items Purchased Section */}
            <div className={styles.section}>
              <div style={{ marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #eaeaea" }}>
                <Skeleton width="180px" height="22px" />
              </div>

              <div className={styles.itemsList}>
                {[1, 2].map((idx) => (
                  <div key={idx} className={styles.itemCard}>
                    <div className={styles.itemImage}>
                      <Skeleton width="100%" height="100%" />
                    </div>
                    <div className={styles.itemInfo}>
                      <div style={{ marginBottom: "6px" }}>
                        <Skeleton width="70%" height="16px" />
                      </div>
                      <Skeleton width="40%" height="13px" />
                    </div>
                    <div className={styles.itemPriceQty}>
                      <div style={{ marginBottom: "4px" }}>
                        <Skeleton width="65px" height="16px" />
                      </div>
                      <Skeleton width="35px" height="12px" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tracking Status Section */}
            <div className={styles.section}>
              <div style={{ marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #eaeaea" }}>
                <Skeleton width="160px" height="22px" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <Skeleton width="100%" height="18px" />
                <Skeleton width="80%" height="14px" />
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Address */}
          <div className={styles.rightCol}>
            {/* Summary Section */}
            <div className={styles.section}>
              <div style={{ marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #eaeaea" }}>
                <Skeleton width="150px" height="22px" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Skeleton width="70px" height="14px" />
                  <Skeleton width="60px" height="14px" />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Skeleton width="60px" height="14px" />
                  <Skeleton width="45px" height="14px" />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Skeleton width="90px" height="14px" />
                  <Skeleton width="50px" height="14px" />
                </div>
                <div style={{ height: "1px", background: "#eaeaea", margin: "8px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Skeleton width="80px" height="18px" />
                  <Skeleton width="90px" height="18px" />
                </div>
              </div>
            </div>

            {/* Delivery Address Section */}
            <div className={styles.section}>
              <div style={{ marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #eaeaea" }}>
                <Skeleton width="160px" height="22px" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <Skeleton width="60%" height="15px" />
                <Skeleton width="85%" height="14px" />
                <Skeleton width="70%" height="14px" />
                <Skeleton width="50%" height="14px" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
