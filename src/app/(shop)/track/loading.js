import Skeleton from "@/components/ui/Skeleton/Skeleton";
import pageStyles from "./page.module.css";
import trackerStyles from "./_components/OrderTracker/OrderTracker.module.css";

/**
 * Pixel-Perfect Order Tracking Skeletal Loading State
 * Matches page.module.css header and OrderTracker.module.css shipment status & timeline.
 */
export default function TrackLoading() {
  return (
    <main className={pageStyles.trackPage} aria-label="Loading logistics tracking details...">
      <div className={pageStyles.container}>
        {/* Header */}
        <div className={pageStyles.header}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
            <Skeleton width="180px" height="12px" variant="pill" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="320px" height="34px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="440px" height="15px" />
          </div>
        </div>

        {/* Tracker Result Card */}
        <div className={trackerStyles.wrapper}>
          <div className={trackerStyles.resultCard}>
            {/* Result Header */}
            <div className={trackerStyles.resultHeader}>
              <div>
                <div style={{ marginBottom: "8px" }}>
                  <Skeleton width="90px" height="20px" variant="pill" />
                </div>
                <div style={{ marginBottom: "6px" }}>
                  <Skeleton width="220px" height="22px" />
                </div>
                <Skeleton width="180px" height="14px" />
              </div>

              <div className={trackerStyles.etaBox}>
                <div style={{ marginBottom: "4px" }}>
                  <Skeleton width="80px" height="11px" />
                </div>
                <Skeleton width="120px" height="16px" />
              </div>
            </div>

            {/* Timeline */}
            <div className={trackerStyles.timeline}>
              {[
                { label: "Order Placed & Verified", sub: "Atelier processing", completed: true },
                { label: "Manifested with Courier", sub: "AWB Generated", completed: true },
                { label: "In Transit to Destination", sub: "Transit Hub", current: true },
                { label: "Out for Delivery", sub: "Last-mile courier", pending: true },
              ].map((step, idx) => (
                <div
                  key={idx}
                  className={`${trackerStyles.timelineStep} ${
                    step.completed ? trackerStyles.completed : step.current ? trackerStyles.current : ""
                  }`}
                >
                  <div className={trackerStyles.stepIndicator}>
                    <div className={trackerStyles.dot} />
                    {idx < 3 && <div className={trackerStyles.line} />}
                  </div>
                  <div className={trackerStyles.stepContent}>
                    <Skeleton width="170px" height="15px" />
                    <Skeleton width="110px" height="12px" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
