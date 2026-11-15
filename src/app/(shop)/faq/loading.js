import Skeleton from "@/components/ui/Skeleton/Skeleton";
import pageStyles from "./page.module.css";
import accordionStyles from "./_components/FaqAccordion/FaqAccordion.module.css";

/**
 * Pixel-Perfect FAQ Skeletal Loading State
 * Matches page.module.css header, FaqAccordion.module.css categoryTabs & accordion items,
 * and contactBanner at bottom.
 */
export default function FAQLoading() {
  return (
    <main className={pageStyles.faqPage} aria-label="Loading FAQs...">
      <div className={pageStyles.container}>
        {/* Header */}
        <div className={pageStyles.header}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
            <Skeleton width="160px" height="12px" variant="pill" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
            <Skeleton width="280px" height="36px" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Skeleton width="440px" height="14px" />
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className={accordionStyles.container}>
          {/* Category Tabs */}
          <div className={accordionStyles.categoryTabs}>
            {["All Queries", "Orders & Shipping", "Sizing & Fit", "Returns & Exchanges"].map((_, idx) => (
              <div key={idx} className={accordionStyles.tabBtn} style={{ pointerEvents: "none" }}>
                <Skeleton width="110px" height="16px" />
              </div>
            ))}
          </div>

          {/* Accordion Questions */}
          <div className={accordionStyles.accordionList}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className={accordionStyles.item} style={{ padding: "20px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Skeleton width="65%" height="18px" />
                  <Skeleton width="16px" height="16px" variant="circle" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Banner */}
        <div className={pageStyles.contactBanner}>
          <div className={pageStyles.bannerContent}>
            <div style={{ marginBottom: "6px" }}>
              <Skeleton width="200px" height="20px" />
            </div>
            <Skeleton width="320px" height="14px" />
          </div>
          <div className={pageStyles.bannerActions}>
            <Skeleton width="130px" height="42px" style={{ borderRadius: "2px" }} />
            <Skeleton width="130px" height="42px" style={{ borderRadius: "2px" }} />
          </div>
        </div>
      </div>
    </main>
  );
}
