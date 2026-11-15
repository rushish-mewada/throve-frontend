import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./_components/AccountDashboard/AccountDashboard.module.css";

/**
 * Pixel-Perfect Account Dashboard Skeletal Loading State
 * Matches the exact userBanner (dark header), sidebar navigation,
 * and luxury order cards from AccountDashboard.module.css.
 */
export default function AccountLoading() {
  return (
    <div className={styles.accountLayout} aria-label="Loading account dashboard...">
      <div className={styles.container}>
        {/* User Banner */}
        <div className={styles.userBanner}>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>
              <Skeleton width="100%" height="100%" variant="circle" />
            </div>
            <div className={styles.userDetails}>
              <div style={{ marginBottom: "6px" }}>
                <Skeleton width="190px" height="26px" />
              </div>
              <Skeleton width="220px" height="15px" />
            </div>
          </div>
          <div className={styles.userTier}>
            <div className={styles.tierHeader}>
              <Skeleton width="100px" height="24px" variant="pill" />
              <Skeleton width="70px" height="16px" />
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: "60%" }} />
            </div>
            <div style={{ marginTop: "6px" }}>
              <Skeleton width="140px" height="12px" />
            </div>
          </div>
        </div>

        {/* Content Grid: Sidebar + Panel */}
        <div className={styles.content}>
          {/* Sidebar Navigation */}
          <div className={styles.sidebar}>
            <div className={styles.nav}>
              {["Orders", "My Profile", "Addresses", "Saved Cards", "Wishlist"].map((item, idx) => (
                <div key={item} className={`${styles.navBtn} ${idx === 0 ? styles.active : ""}`} style={{ pointerEvents: "none" }}>
                  <Skeleton width="18px" height="18px" variant="circle" />
                  <Skeleton width="100px" height="15px" />
                </div>
              ))}
              <div className={styles.navDivider} />
              <div className={styles.logoutBtn} style={{ pointerEvents: "none" }}>
                <Skeleton width="18px" height="18px" variant="circle" />
                <Skeleton width="70px" height="15px" />
              </div>
            </div>
          </div>

          {/* Main Panel */}
          <div className={styles.panel}>
            <div className={styles.tabTitle} style={{ display: "flex", alignItems: "center" }}>
              <Skeleton width="140px" height="28px" />
              <span className={styles.countBadge}>
                <Skeleton width="14px" height="14px" />
              </span>
            </div>

            {/* Luxury Order Cards */}
            <div className={styles.orderList}>
              {[1, 2].map((idx) => (
                <div key={idx} className={styles.luxuryOrderCard}>
                  {/* Header Bar */}
                  <div className={styles.orderCardHeader}>
                    <div className={styles.orderRefCol}>
                      <div className={styles.orderIdRow}>
                        <span className={styles.orderTag}>ORDER</span>
                        <Skeleton width="130px" height="16px" />
                      </div>
                      <div className={styles.orderDate}>
                        <Skeleton width="110px" height="13px" />
                      </div>
                    </div>
                    <div className={styles.orderStatusCol}>
                      <div className={styles.statusCapsule} style={{ background: "#f5f5f4" }}>
                        <Skeleton width="80px" height="14px" variant="pill" />
                      </div>
                      <div className={styles.orderTotalRow}>
                        <Skeleton width="85px" height="17px" />
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className={styles.orderCardBody}>
                    <div className={styles.orderItemRow}>
                      <div className={styles.orderCardMedia}>
                        <Skeleton width="100%" height="100%" />
                      </div>
                      <div className={styles.orderCardDetails}>
                        <div className={styles.orderItemMeta}>
                          <Skeleton width="60%" height="16px" />
                          <Skeleton width="30%" height="13px" />
                        </div>
                        <div style={{ marginTop: "4px" }}>
                          <Skeleton width="70px" height="15px" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
