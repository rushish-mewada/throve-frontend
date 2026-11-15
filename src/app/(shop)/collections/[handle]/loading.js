import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ProductCardSkeleton from "@/components/ui/Skeleton/ProductCardSkeleton";
import plpStyles from "./page.module.css";
import headerStyles from "./_components/CollectionHeader/CollectionHeader.module.css";
import filterStyles from "./_components/Filters/Filters.module.css";
import gridStyles from "./_components/CollectionGrid/CollectionGrid.module.css";

/**
 * Pixel-Perfect Collection Listing Skeletal Loading State
 * Matches the exact layout of CollectionHeader, Sidebar Filters, and CollectionGrid.
 */
export default function CollectionLoading() {
  return (
    <div className={plpStyles.plpLayout} aria-label="Loading collection drops...">
      {/* 1. Collection Header & Breadcrumbs */}
      <div className={headerStyles.header}>
        <nav aria-label="Breadcrumb" className={headerStyles.breadcrumbs}>
          <ol className={headerStyles.breadcrumbList}>
            <li className={headerStyles.breadcrumbItem}>
              <span className={headerStyles.breadcrumbLink}>Home</span>
            </li>
            <li className={headerStyles.breadcrumbSeparator} aria-hidden="true">/</li>
            <li className={headerStyles.breadcrumbItem} aria-current="page">
              <Skeleton width="130px" height="13px" variant="pill" />
            </li>
          </ol>
        </nav>

        <div className={headerStyles.titleContainer}>
          <h1 className={headerStyles.title} style={{ margin: "4px 0 8px" }}>
            <Skeleton width="280px" height="38px" />
          </h1>
          <div className={headerStyles.description}>
            <Skeleton width="480px" height="14px" />
          </div>
        </div>
      </div>

      {/* 2. Main Content Split: Sidebar Filters (280px) + Grid Container (1fr) */}
      <div className={plpStyles.mainContent}>
        {/* Sidebar Filter Shimmer */}
        <aside className={plpStyles.sidebar}>
          <div className={filterStyles.filtersWrapper}>
            <div className={filterStyles.filtersHeader}>
              <h3 className={filterStyles.filterTitle}>Filters</h3>
            </div>

            {/* Filter Group: Category */}
            <div className={filterStyles.filterGroup}>
              <div className={filterStyles.filterHeader}>
                <span>Category</span>
              </div>
              <div className={filterStyles.filterContent} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "8px 0" }}>
                <Skeleton width="110px" height="14px" />
                <Skeleton width="130px" height="14px" />
                <Skeleton width="90px" height="14px" />
              </div>
            </div>

            {/* Filter Group: Price */}
            <div className={filterStyles.filterGroup}>
              <div className={filterStyles.filterHeader}>
                <span>Price</span>
              </div>
              <div className={filterStyles.filterContent} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "8px 0" }}>
                <Skeleton width="140px" height="14px" />
                <Skeleton width="160px" height="14px" />
              </div>
            </div>

            {/* Filter Group: Size */}
            <div className={filterStyles.filterGroup}>
              <div className={filterStyles.filterHeader}>
                <span>Size</span>
              </div>
              <div className={filterStyles.sizeGrid}>
                {["S", "M", "L", "XL"].map((sz) => (
                  <div key={sz} className={filterStyles.sizeBtn} style={{ opacity: 0.65 }}>
                    {sz}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className={plpStyles.gridContainer}>
          {/* Toolbar: Product Count & Sort */}
          <div className={plpStyles.toolbar}>
            <span className={plpStyles.productCount}>
              <Skeleton width="140px" height="14px" variant="pill" />
            </span>
            <div className={plpStyles.sortDropdown}>
              <span>Sort by:</span>
              <Skeleton width="120px" height="34px" style={{ borderRadius: "4px" }} />
            </div>
          </div>

          {/* 3-Column Luxury Product Grid */}
          <div className={gridStyles.grid}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
