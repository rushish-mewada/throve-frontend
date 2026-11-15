import Skeleton from "@/components/ui/Skeleton/Skeleton";
import pdpStyles from "./page.module.css";
import galleryStyles from "./_components/ProductGallery/ProductGallery.module.css";
import infoStyles from "./_components/ProductInfo/ProductInfo.module.css";

/**
 * Pixel-Perfect PDP Skeletal Loading State
 * Uses the exact CSS modules and layout classes from:
 * 1. pdpLayout & topSection (page.module.css)
 * 2. ProductGallery (ProductGallery.module.css)
 * 3. ProductInfo & AddToCart (ProductInfo.module.css)
 */
export default function ProductLoading() {
  return (
    <main className={pdpStyles.pdpLayout} aria-label="Loading garment atelier details...">
      {/* 1. Breadcrumbs Trail */}
      <nav aria-label="Breadcrumb" className={pdpStyles.breadcrumbs}>
        <ol className={pdpStyles.breadcrumbList}>
          <li className={pdpStyles.breadcrumbItem}>
            <span className={pdpStyles.breadcrumbLink}>Home</span>
          </li>
          <li className={pdpStyles.breadcrumbSeparator} aria-hidden="true">/</li>
          <li className={pdpStyles.breadcrumbItem}>
            <Skeleton width="48px" height="13px" variant="pill" />
          </li>
          <li className={pdpStyles.breadcrumbSeparator} aria-hidden="true">/</li>
          <li className={pdpStyles.breadcrumbItem} aria-current="page">
            <Skeleton width="180px" height="13px" variant="pill" />
          </li>
        </ol>
      </nav>

      {/* 2. Top 2-Column Section (Gallery + Info) */}
      <div className={pdpStyles.topSection}>
        {/* Left Column: Gallery */}
        <div className={galleryStyles.gallery}>
          <div className={galleryStyles.mainImageContainer}>
            <Skeleton
              width="100%"
              height="100%"
              style={{ position: "absolute", inset: 0, borderRadius: 0 }}
            />
            {/* Top-Right Floating Share/Wishlist Icons */}
            <div className={galleryStyles.actionIcons}>
              <div className={galleryStyles.iconBtn} style={{ opacity: 0.7, pointerEvents: "none" }}>
                <Skeleton width="16px" height="16px" variant="circle" />
              </div>
              <div className={galleryStyles.iconBtn} style={{ opacity: 0.7, pointerEvents: "none" }}>
                <Skeleton width="16px" height="16px" variant="circle" />
              </div>
            </div>
          </div>

          {/* 5-Thumbnail Rail */}
          <div className={galleryStyles.thumbnailStrip}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className={`${galleryStyles.thumbnail} ${idx === 0 ? galleryStyles.thumbnailActive : ""}`}
              >
                <Skeleton width="100%" height="100%" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Product Info & Form */}
        <div className={infoStyles.infoContainer}>
          {/* Subtitle / Drop Label */}
          <div className={infoStyles.collectionName}>
            <Skeleton width="160px" height="14px" variant="pill" />
          </div>

          {/* Product Title */}
          <h1 className={infoStyles.title} style={{ margin: "4px 0 10px" }}>
            <Skeleton width="88%" height="32px" />
          </h1>

          {/* Price & Meta Badges Row */}
          <div className={infoStyles.priceRow}>
            <div className={infoStyles.priceGroup}>
              <Skeleton width="68px" height="18px" />
              <Skeleton width="96px" height="28px" />
            </div>
            <div className={infoStyles.metaGroup}>
              <span className={infoStyles.stockCapsule}>
                <span className={infoStyles.stockDot} style={{ animation: "none" }} />
                <span>In Stock</span>
              </span>
              <span className={infoStyles.soldCapsule}>
                <Skeleton width="78px" height="12px" variant="pill" />
              </span>
            </div>
          </div>

          {/* Description Preview */}
          <div className={infoStyles.descriptionGroup} style={{ margin: "10px 0 16px" }}>
            <Skeleton width="100%" height="14px" style={{ marginBottom: "6px" }} />
            <Skeleton width="94%" height="14px" style={{ marginBottom: "6px" }} />
            <Skeleton width="75%" height="14px" />
          </div>

          {/* Options: Colors */}
          <div className={infoStyles.optionGroup}>
            <span className={infoStyles.optionLabel}>
              <Skeleton width="120px" height="13px" variant="pill" />
            </span>
            <div className={infoStyles.swatchList}>
              <Skeleton width="28px" height="28px" variant="circle" />
              <Skeleton width="28px" height="28px" variant="circle" />
            </div>
          </div>

          {/* Options: Sizes */}
          <div className={infoStyles.optionGroup}>
            <div className={infoStyles.sizeHeader}>
              <span className={infoStyles.optionLabel}>
                <Skeleton width="110px" height="13px" variant="pill" />
              </span>
              <span className={infoStyles.sizeGuideBtn} style={{ opacity: 0.6 }}>
                View Size Chart
              </span>
            </div>
            <div className={infoStyles.sizeList}>
              <div className={infoStyles.sizeBtn} style={{ opacity: 0.7 }}>
                <Skeleton width="24px" height="14px" />
              </div>
              <div className={infoStyles.sizeBtn} style={{ opacity: 0.7 }}>
                <Skeleton width="24px" height="14px" />
              </div>
              <div className={infoStyles.sizeBtn} style={{ opacity: 0.7 }}>
                <Skeleton width="24px" height="14px" />
              </div>
            </div>
          </div>

          {/* Action CTA Buttons */}
          <div className={infoStyles.actions}>
            <div
              className={infoStyles.addToCartBtn}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.75 }}
            >
              <Skeleton width="110px" height="16px" variant="pill" style={{ background: "#3f3f46" }} />
            </div>
            <div
              className={infoStyles.checkoutNowBtn}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.75 }}
            >
              <Skeleton width="80px" height="16px" variant="pill" />
            </div>
          </div>

          {/* Pincode Availability Row */}
          <div className={infoStyles.pincodeSection} style={{ marginTop: "16px" }}>
            <div className={infoStyles.pincodeToggleBtn} style={{ pointerEvents: "none" }}>
              <div className={infoStyles.pincodeToggleLeft}>
                <Skeleton width="18px" height="18px" variant="circle" />
                <Skeleton width="190px" height="14px" variant="pill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
