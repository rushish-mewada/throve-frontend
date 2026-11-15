import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import heroStyles from "./(shop)/_components/HeroSection/HeroSection.module.css";
import categoryStyles from "./(shop)/_components/CategorySection/CategorySection.module.css";
import arrivalsStyles from "./(shop)/_components/NewArrivalsSection/NewArrivalsSection.module.css";
import lookStyles from "./(shop)/_components/ShopTheLookSection/ShopTheLookSection.module.css";

/**
 * Pixel-Perfect Homepage Skeletal Loading State
 * Mirrors the exact DOM structure and CSS modules of:
 * 1. HeroSection & Slider
 * 2. CategorySection (4 cards)
 * 3. NewArrivalsSection (4-card luxury grid)
 * 4. ShopTheLookSection (split study layout)
 */
export default function HomeLoading() {
  return (
    <div aria-label="Loading collection showcase..." style={{ overflowX: "hidden" }}>
      {/* 1. Hero Section Skeleton */}
      <section className={heroStyles.hero}>
        <div className={heroStyles.gridOverlay} />
        <div className={heroStyles.header}>
          <span className={heroStyles.subtitle}>
            <Skeleton width="90px" height="13px" variant="pill" />
          </span>
          <h1 className={heroStyles.title} style={{ marginTop: "4px" }}>
            <Skeleton width="340px" height="42px" />
          </h1>
        </div>

        {/* Center Hero Slide Shimmer */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 20px" }}>
          <Skeleton
            width="min(860px, 90%)"
            height="min(520px, 70vh)"
            style={{ borderRadius: "8px" }}
          />
        </div>
      </section>

      {/* 2. Category Section Skeleton */}
      <section className={categoryStyles.categorySection}>
        <div className={categoryStyles.container}>
          <div className={categoryStyles.grid}>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className={categoryStyles.categoryCard}>
                <div className={categoryStyles.imageWrapper}>
                  <Skeleton width="100%" height="100%" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
                </div>
                <div style={{ marginTop: "8px" }}>
                  <Skeleton width="80px" height="16px" variant="pill" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. New Arrivals Section Skeleton */}
      <section className={arrivalsStyles.newArrivalsSection}>
        <div className={arrivalsStyles.container}>
          <div className={arrivalsStyles.headerRow}>
            <h2 className={arrivalsStyles.title}>
              <Skeleton width="220px" height="40px" />
            </h2>
            <span className={arrivalsStyles.seeAllLink}>
              <Skeleton width="70px" height="16px" variant="pill" />
            </span>
          </div>

          <div className={arrivalsStyles.grid}>
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
          </div>
        </div>
      </section>

      {/* 4. Shop The Look Section Skeleton */}
      <section className={lookStyles.shopTheLookSection}>
        <div className={lookStyles.container}>
          <div className={lookStyles.splitLayout}>
            {/* Left Lookbook Study Photo */}
            <div className={lookStyles.leftColumn}>
              <div className={lookStyles.mainImageWrapper}>
                <Skeleton width="100%" height="100%" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
              </div>
            </div>

            {/* Right Featured Items */}
            <div className={lookStyles.rightColumn}>
              <div className={lookStyles.textContent}>
                <h2 className={lookStyles.title}>
                  <Skeleton width="240px" height="34px" />
                </h2>
                <div style={{ margin: "12px 0 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <Skeleton width="92%" height="14px" />
                  <Skeleton width="78%" height="14px" />
                </div>
              </div>

              <div className={lookStyles.productsGrid}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
