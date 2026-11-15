import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./page.module.css";

/**
 * Pixel-Perfect Checkout Skeletal Loading State
 * Matches the exact 58%/42% split layout, leftCol address/payment forms,
 * and rightCol sticky order summary from page.module.css.
 */
export default function CheckoutLoading() {
  return (
    <div className={styles.checkoutLayout} aria-label="Preparing secure checkout session...">
      {/* Left Column: Form & Steps */}
      <div className={styles.leftCol}>
        <div className={styles.header}>
          <div className={styles.logoLink}>
            <Skeleton width="110px" height="26px" />
          </div>
          <div className={styles.securityBadge}>
            <Skeleton width="12px" height="12px" variant="circle" />
            <Skeleton width="140px" height="12px" variant="pill" />
          </div>
        </div>

        <div className={styles.checkoutForm}>
          {/* Step 1: Contact & Delivery Address Block */}
          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeading}>
              <div className={styles.headingLeft}>
                <span className={styles.stepPill}>1</span>
                <span>Contact &amp; Delivery Address</span>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.fullWidth}>
                <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
              </div>
              <div>
                <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
              </div>
              <div>
                <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
              </div>
              <div className={styles.fullWidth}>
                <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
              </div>
              <div>
                <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
              </div>
              <div>
                <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
              </div>
            </div>
          </div>

          {/* Step 2: Shipping Method */}
          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeading}>
              <div className={styles.headingLeft}>
                <span className={styles.stepPill}>2</span>
                <span>Express Delivery</span>
              </div>
            </div>
            <div className={styles.shippingBanner}>
              <div className={styles.shippingInfo}>
                <Skeleton width="16px" height="16px" variant="circle" />
                <Skeleton width="210px" height="13px" variant="pill" />
              </div>
              <span className={styles.shippingPrice}>FREE</span>
            </div>
          </div>

          {/* Step 3: Payment Method */}
          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeading}>
              <div className={styles.headingLeft}>
                <span className={styles.stepPill}>3</span>
                <span>Payment Method</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Skeleton width="100%" height="52px" style={{ borderRadius: "6px" }} />
              <Skeleton width="100%" height="52px" style={{ borderRadius: "6px" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Order Summary */}
      <div className={styles.rightCol}>
        <div style={{ maxWidth: "440px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#1c1917", margin: 0, paddingBottom: "12px", borderBottom: "1px solid #e7e5e4" }}>
            Order Summary
          </h2>

          {/* Item Row Preview */}
          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            <Skeleton width="64px" height="78px" style={{ borderRadius: "6px", flexShrink: 0 }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
              <Skeleton width="75%" height="14px" />
              <Skeleton width="45%" height="11px" />
            </div>
            <Skeleton width="55px" height="15px" />
          </div>

          {/* Coupon Input */}
          <div className={styles.couponCard}>
            <div className={styles.couponInput} style={{ background: "#f5f5f4" }}>
              <Skeleton width="80px" height="14px" />
            </div>
            <div className={styles.couponButton} style={{ opacity: 0.7, pointerEvents: "none" }}>
              Apply
            </div>
          </div>

          {/* Loyalty Toggle Skeleton */}
          <div style={{ height: "46px", background: "#fafaf9", border: "1px solid #e7e5e4", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
            <Skeleton width="230px" height="14px" />
            <Skeleton width="40px" height="22px" variant="pill" />
          </div>

          {/* Cost Breakdown */}
          <div className={styles.costBreakdown}>
            <div className={styles.costRow}>
              <span>Subtotal</span>
              <Skeleton width="60px" height="14px" />
            </div>
            <div className={styles.costRow}>
              <span>Shipping</span>
              <span style={{ color: "#166534", fontWeight: 600, fontSize: "0.85rem" }}>FREE</span>
            </div>
            <div className={styles.costRow}>
              <span>Estimated GST</span>
              <Skeleton width="50px" height="14px" />
            </div>
          </div>

          {/* Place Order CTA Skeleton */}
          <Skeleton width="100%" height="50px" style={{ borderRadius: "6px" }} />
        </div>
      </div>
    </div>
  );
}
