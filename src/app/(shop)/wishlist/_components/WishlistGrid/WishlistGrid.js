"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import styles from './WishlistGrid.module.css';

export default function WishlistGrid() {
  const { wishlistItems: items, removeFromWishlist, addToCart, setIsCartDrawerOpen, openQuickSize } = useStore();
  const [addedToast, setAddedToast] = useState(null);

  const handleRemove = (id) => {
    removeFromWishlist(id);
  };

  const handleMoveToBag = (item) => {
    if (item.size) {
      addToCart(item, item.size, 'Standard', 1);
      removeFromWishlist(item.id);
      setAddedToast(`Added ${item.title} to bag`);
      setIsCartDrawerOpen(true);
      setTimeout(() => {
        setAddedToast(null);
      }, 3000);
    } else {
      openQuickSize(item);
    }
  };

  if (items.length === 0) {
    return (
      <div className={styles.emptyStateContainer}>
        <div className={styles.emptyCard}>
          <div className={styles.emptyIconCircle}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <h2 className={styles.emptyTitle}>No Saved Pieces Yet</h2>
          <p className={styles.emptyText}>
            Explore our inaugural S/S 25 collection and curate your personal selection of architectural silhouettes.
          </p>
          <Link prefetch={false} href="/collections" className={styles.exploreBtn}>
            <span>Explore Collections</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {addedToast && (
        <div className={styles.toast} role="alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{addedToast}</span>
        </div>
      )}

      <div className={styles.countBar}>
        <span className={styles.itemCount}>{items.length} {items.length === 1 ? 'ITEM' : 'ITEMS'} SAVED</span>
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <div key={item.id} className={styles.card}>
            <div className={styles.imageContainer}>
              <Link prefetch={false} href={`/product/${item.handle}`} className={styles.imageLink}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </Link>
              <button
                type="button"
                className={styles.removeBtn}
                onClick={() => handleRemove(item.id)}
                aria-label={`Remove ${item.title} from wishlist`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              {!item.inStock && (
                <div className={styles.stockBadge}>Out of Stock</div>
              )}
            </div>

            <div className={styles.details}>
              <span className={styles.category}>{item.category}</span>
              <h3 className={styles.itemTitle}>
                <Link prefetch={false} href={`/product/${item.handle}`}>{item.title}</Link>
              </h3>

              <div className={styles.priceRow}>
                <span className={styles.price}>
                  ₹{(item.priceNum || (typeof item.price === 'number' ? item.price : parseInt(String(item.price || 0).replace(/\D/g, ''), 10) || 0)).toLocaleString('en-IN')}
                </span>
                {item.originalPrice && (
                  <span className={styles.originalPrice}>₹{item.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>

              <div className={styles.metaRow}>
                <span className={styles.sizeTag}>Size: {item.size}</span>
              </div>

              <button
                type="button"
                className={styles.actionBtn}
                disabled={!item.inStock}
                onClick={() => handleMoveToBag(item)}
              >
                {item.inStock ? 'Move to Bag' : 'Notify Me'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
