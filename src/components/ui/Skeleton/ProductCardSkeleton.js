import Skeleton from "./Skeleton";
import cardStyles from "@/components/ui/ProductCard/ProductCard.module.css";

/**
 * Pixel-Perfect Product Card Skeleton Loader
 * Uses the exact same CSS classes and element layout as the live ProductCard.
 */
export default function ProductCardSkeleton() {
  return (
    <div className={cardStyles.productCard} aria-hidden="true">
      {/* 3:4 Luxury Image Container with Floating Action Badges */}
      <div className={cardStyles.imageContainer}>
        <Skeleton
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, borderRadius: 0 }}
        />
        <div className={cardStyles.cardActions}>
          <div className={cardStyles.actionBtn} style={{ opacity: 0.65, pointerEvents: "none" }}>
            <Skeleton width="15px" height="15px" variant="circle" />
          </div>
          <div className={cardStyles.actionBtn} style={{ opacity: 0.65, pointerEvents: "none" }}>
            <Skeleton width="15px" height="15px" variant="circle" />
          </div>
        </div>
      </div>

      {/* Product Metadata Block */}
      <div className={cardStyles.productInfo}>
        <div className={cardStyles.productTitle} style={{ minHeight: "1.25rem", margin: "2px 0 4px" }}>
          <Skeleton width="82%" height="14px" />
        </div>

        {/* Rating & Stock Status Capsule Row */}
        <div className={cardStyles.ratingRow}>
          <div className={cardStyles.ratingCapsuleGroup}>
            <span
              className={cardStyles.stockCapsuleMini}
              style={{ borderColor: "#e4e4e7", backgroundColor: "#f4f4f5" }}
            >
              <span
                className={cardStyles.stockDotMini}
                style={{ backgroundColor: "#a1a1aa", animation: "none", boxShadow: "none" }}
              />
              <Skeleton width="42px" height="10px" />
            </span>
            <span className={cardStyles.noReviews}>
              <Skeleton width="68px" height="10px" />
            </span>
          </div>
        </div>

        {/* Price & Swatches Row */}
        <div className={cardStyles.infoBottom}>
          <div className={cardStyles.priceGroup}>
            <Skeleton width="72px" height="18px" />
          </div>
          <div className={cardStyles.colorSwatches} style={{ gap: "4px" }}>
            <Skeleton width="13px" height="13px" variant="circle" />
            <Skeleton width="13px" height="13px" variant="circle" />
          </div>
        </div>
      </div>
    </div>
  );
}
