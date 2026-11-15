import Image from 'next/image';
import Link from 'next/link';
import { getCollections } from '@/lib/storefront/collections';
import styles from './page.module.css';

export const metadata = {
  title: 'All Collections | Throve Official',
  description: 'Explore the S/S 25 inaugural drops, tailored silhouettes, and architectural pieces crafted in India.',
};

const COLLECTIONS = [
  {
    handle: 'women',
    title: "Women's Collection",
    subtitle: 'Contoured princess seams, architectural sheath lines, and sculptured silhouettes.',
    itemCount: '4 Styles',
    image: '/products/navy-tailored-mini-dress/main.jpg?v=3',
  },
  {
    handle: 'men',
    title: "Men's Collection",
    subtitle: 'Sharp silhouettes, architectural collars, and tailored cuts engineered for modern men.',
    itemCount: '2 Styles',
    image: '/products/asymmetric-mandarin-shirt/main.jpg?v=3',
  },
  {
    handle: 'new-arrivals',
    title: 'New Arrivals · S/S 25',
    subtitle: 'First launch edition. Six debut pieces defined by precision tech-pack tailoring and bespoke details.',
    itemCount: '6 Styles',
    image: '/products/scalloped-sweetheart-top/main.jpg?v=3',
  },
  {
    handle: 'dresses',
    title: 'Architectural Dresses',
    subtitle: 'Precision tailored mini and princess sheath silhouettes crafted for contemporary luxury occasions.',
    itemCount: '2 Styles',
    image: '/products/sleeveless-princess-sheath-dress/main.jpg?v=3',
  },
  {
    handle: 'shirts',
    title: 'Tailored Shirts & Tops',
    subtitle: 'Overlapping mandarin plackets, bespoke geometric buttons, and sculpted sweetheart tops.',
    itemCount: '2 Styles',
    image: '/products/asymmetric-mandarin-shirt/front.jpg?v=3',
  },
  {
    handle: 'trousers',
    title: 'Tailored Trousers & Pants',
    subtitle: 'Italian Riviera double-pleat formal trousers and sweeping high-waisted circular flare tailoring.',
    itemCount: '2 Styles',
    image: '/products/pleated-formal-pants/main.jpg?v=3',
  },
];

const COLLECTION_IMAGE_MAP = {
  women: '/products/navy-tailored-mini-dress/main.jpg?v=3',
  men: '/products/asymmetric-mandarin-shirt/main.jpg?v=3',
  'new-arrivals': '/products/scalloped-sweetheart-top/main.jpg?v=3',
  dresses: '/products/sleeveless-princess-sheath-dress/main.jpg?v=3',
  shirts: '/products/asymmetric-mandarin-shirt/front.jpg?v=3',
  trousers: '/products/pleated-formal-pants/main.jpg?v=3',
};

function resolveSafeImage(col, handleLower, fallbackCol) {
  const candidates = [
    typeof col?.image === 'string' ? col.image : col?.image?.url,
    typeof col?.thumbnail === 'string' ? col.thumbnail : col?.thumbnail?.url,
    COLLECTION_IMAGE_MAP[handleLower],
    typeof fallbackCol?.image === 'string' ? fallbackCol.image : fallbackCol?.image?.url,
    handleLower === 'men'
      ? '/products/asymmetric-mandarin-shirt/main.jpg?v=3'
      : '/products/navy-tailored-mini-dress/main.jpg?v=3',
  ];

  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }

  return '/products/navy-tailored-mini-dress/main.jpg?v=3';
}

export default async function CollectionsPage() {
  let displayCollections = COLLECTIONS;
  try {
    const liveList = await getCollections();
    if (Array.isArray(liveList) && liveList.length > 0) {
      displayCollections = liveList.map((col) => {
        const handleLower = String(col.handle || '').toLowerCase();
        const fallbackCol = COLLECTIONS.find((c) => c.handle.toLowerCase() === handleLower);
        const resolvedImage = resolveSafeImage(col, handleLower, fallbackCol);

        return {
          handle: col.handle,
          title: col.title || fallbackCol?.title || col.handle,
          subtitle: col.description || fallbackCol?.subtitle || 'Collection',
          itemCount: col.productsCount ? `${col.productsCount} Styles` : (col.itemCount || fallbackCol?.itemCount || 'Curated Styles'),
          image: resolvedImage,
        };
      });
    }
  } catch {
    displayCollections = COLLECTIONS;
  }

  return (
    <main className={styles.collectionsPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>INAUGURAL EDITION</span>
          <h1 className={styles.title}>All Collections</h1>
          <p className={styles.subtitle}>
            Explore the S/S 25 inaugural drops and tailored silhouettes in the Throve ecosystem.
          </p>
        </div>

        <div className={styles.grid}>
          {displayCollections.map((col) => (
            <Link prefetch={false}
              key={col.handle}
              href={`/collections/${col.handle}`}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                {col.image && typeof col.image === 'string' && col.image.trim().length > 0 && (
                  <Image
                    src={col.image}
                    alt={col.title || 'Collection'}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                )}
                <div className={styles.overlay} />
                <span className={styles.badge}>{col.itemCount}</span>
              </div>
              <div className={styles.cardContent}>
                <h2 className={styles.colTitle}>{col.title}</h2>
                <p className={styles.colSubtitle}>{col.subtitle}</p>
                <span className={styles.cta}>
                  Explore Drop
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
