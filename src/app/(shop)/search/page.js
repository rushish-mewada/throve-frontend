import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard/ProductCard';
import { searchProducts } from '@/lib/storefront/products';
import styles from './page.module.css';

export default async function SearchPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const rawQuery = (resolvedSearchParams?.q || '').trim();

  let matchedProducts = [];
  if (rawQuery) {
    try {
      const liveMatches = await searchProducts(rawQuery);
      if (Array.isArray(liveMatches)) {
        matchedProducts = liveMatches;
      }
    } catch {
      matchedProducts = [];
    }
  }

  const resultCount = matchedProducts.length;

  return (
    <main className={styles.searchLayout}>
      <div className={styles.header}>
        {rawQuery ? (
          <>
            <h1>Search Results for "{rawQuery}"</h1>
            <p>{resultCount} {resultCount === 1 ? 'item' : 'items'} found</p>
          </>
        ) : (
          <>
            <h1>Search Throve</h1>
            <p>Enter a keyword to search for products</p>
          </>
        )}
      </div>
      
      <div className={styles.mainContent}>
        {!rawQuery ? (
          <div className={styles.emptyState}>
            <form className={styles.searchForm}>
              <input type="text" name="q" placeholder="Search for jackets, shirts, etc..." className={styles.searchInput} />
              <button type="submit" className={styles.searchBtn}>Search</button>
            </form>
          </div>
        ) : resultCount === 0 ? (
          <div className={styles.emptyState}>
            <h2>No results found</h2>
            <p>We couldn't find any items matching "{rawQuery}". Try checking your spelling or using different keywords.</p>
            <Link prefetch={false} href="/collections" className={styles.primaryBtn}>Shop All</Link>
          </div>
        ) : (
          <div className={styles.gridContainer}>
            <div className={styles.toolbar}>
              <div className={styles.filtersBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                </svg>
                <span>Filter</span>
              </div>
              <div className={styles.sortDropdown}>
                <span>Sort by:</span>
                <select className={styles.select}>
                  <option>Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                </select>
              </div>
            </div>
            
            <div className={styles.productGrid}>
              {matchedProducts.map((product) => (
                <ProductCard
                  key={product.id || product.handle}
                  product={product}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
