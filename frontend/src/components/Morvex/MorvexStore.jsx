import React, { useEffect, useMemo, useState } from 'react';
import './MorvexStore.css';
import {
  NAV_LINKS,
  CATALOG_PRODUCTS,
  getCollectionProducts,
  getStockCount,
  getStockState,
  isSizeSoldOut,
} from './data/catalog';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import TrustBar from './components/TrustBar.jsx';
import CollectionCards from './components/CollectionCards.jsx';
import NewSeasonBanner from './components/NewSeasonBanner.jsx';
import FooterPillars from './components/FooterPillars.jsx';
import CollectionPage from './components/CollectionPage.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import LookbookModal from './components/LookbookModal.jsx';
import SearchModal from './components/SearchModal.jsx';
import AccountModal from './components/AccountModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';

const CART_KEY = 'morvex.cart.v2';
const SIZES_KEY = 'morvex.sizes.v2';

function readStored(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

/** Rebuild cart lines from the catalog so images always stay current. */
function hydrateCart(stored) {
  if (!Array.isArray(stored)) return [];
  const seen = new Set();
  return stored
    .map((line) => {
      if (!line || typeof line !== 'object') return null;
      const product = CATALOG_PRODUCTS.find((p) => p.id === line.id);
      if (!product || getStockState(product).soldOut) return null;
      const size = product.sizes.includes(line.size)
        ? line.size
        : product.sizes.find((s) => !isSizeSoldOut(product, s));
      if (!size || isSizeSoldOut(product, size)) return null;
      const key = `${product.id}-${size}`;
      if (seen.has(key)) return null;
      seen.add(key);
      const qty = Math.max(1, Math.min(Number(line.qty) || 1, getStockCount(product)));
      return { ...product, size, qty };
    })
    .filter(Boolean);
}

/** Persist only the essentials so a rebuild with new image hashes keeps working. */
function serializeCart(cart) {
  return cart.map(({ id, size, qty }) => ({ id, size, qty }));
}

function hydrateSizes(stored) {
  if (!stored || typeof stored !== 'object') return {};
  return Object.entries(stored).reduce((acc, [id, size]) => {
    const product = CATALOG_PRODUCTS.find((p) => p.id === id);
    if (!product) return acc;
    const available =
      product.sizes.includes(size) && !isSizeSoldOut(product, size);
    const fallback = product.sizes.find((s) => !isSizeSoldOut(product, s));
    if (available) acc[id] = size;
    else if (fallback) acc[id] = fallback;
    return acc;
  }, {});
}

export default function MorvexStore() {
  const [activeNav, setActiveNav] = useState('New In');
  const [collectionView, setCollectionView] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizes, setSelectedSizes] = useState(() =>
    hydrateSizes(readStored(SIZES_KEY, {}))
  );
  const [cart, setCart] = useState(() =>
    hydrateCart(readStored(CART_KEY, []))
  );
  const [toast, setToast] = useState('');

  // Persist the bag + chosen sizes between visits.
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(serializeCart(cart)));
    } catch {
      /* storage may be blocked — the store still works in-memory */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SIZES_KEY, JSON.stringify(selectedSizes));
    } catch {
      /* ignore */
    }
  }, [selectedSizes]);

  // Keep two open tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === CART_KEY) {
        try {
          setCart(hydrateCart(e.newValue ? JSON.parse(e.newValue) : []));
        } catch {
          /* ignore malformed writes */
        }
      }
      if (e.key === SIZES_KEY) {
        try {
          setSelectedSizes(hydrateSizes(e.newValue ? JSON.parse(e.newValue) : {}));
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(
    () => () => window.clearTimeout(window.__morvexToastTimer),
    []
  );

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const bagSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const collectionProducts = useMemo(
    () => (collectionView ? getCollectionProducts(collectionView) : []),
    [collectionView]
  );

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__morvexToastTimer);
    window.__morvexToastTimer = window.setTimeout(() => setToast(''), 2600);
  };

  const handleAddToCart = (product) => {
    if (!product) return;
    const stock = getStockState(product);
    if (stock.soldOut) {
      showToast(`${product.name} is sold out — join the waitlist`);
      return;
    }

    const size =
      selectedSizes[product.id] ||
      product.sizes.find((s) => !isSizeSoldOut(product, s)) ||
      product.sizes[0];

    if (isSizeSoldOut(product, size)) {
      showToast(`Size ${size} is sold out — try another size`);
      return;
    }

    const existing = cart.find(
      (item) => item.id === product.id && item.size === size
    );
    if (existing && existing.qty >= stock.count) {
      showToast(`Only ${stock.count} left in size ${size}`);
      return;
    }

    setCart((prev) => {
      const match = prev.find(
        (item) => item.id === product.id && item.size === size
      );
      if (match) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, qty: Math.min(item.qty + 1, stock.count) }
            : item
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
    showToast(`Added ${product.name} (${size}) to your bag`);
  };

  const updateCartQty = (id, size, delta) => {
    const product = CATALOG_PRODUCTS.find((p) => p.id === id);
    const max = product ? Math.max(1, getStockCount(product)) : 99;
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: Math.min(item.qty + delta, max) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const openCollection = (filterName) => {
    setActiveNav(NAV_LINKS.includes(filterName) ? filterName : 'Collections');
    setSearchQuery('');
    setIsSearchOpen(false);
    setCollectionView(filterName);
  };

  const closeCollection = () => {
    setCollectionView(null);
    setActiveProduct(null);
  };

  return (
    <div className="min-h-screen w-full text-white font-editorial-sans relative overflow-x-hidden">
      {!collectionView && <ScrollProgress />}

      {/* Subtle Ambient Champagne Spotlights */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 72% 24%, rgba(226, 200, 168, 0.11) 0%, transparent 42%), radial-gradient(circle at 50% 62%, rgba(196, 164, 128, 0.06) 0%, transparent 50%)',
        }}
      />

      {/* Light Editorial Hero Band */}
      <div className="hero-cream relative z-10">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-7 lg:px-10">
          <Navbar
            activeNav={activeNav}
            totalBagCount={totalBagCount}
            onResetHome={() => {
              closeCollection();
              setActiveNav('New In');
            }}
            onSelectNav={openCollection}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenAccount={() => setIsAccountOpen(true)}
            onOpenCart={() => setIsCartOpen(true)}
          />
        </div>

        <HeroSection
          onShopNewArrivals={() => openCollection('New In')}
          onWatchCollection={() => setIsVideoModalOpen(true)}
        />
      </div>

      {/* Main Centered Editorial Container */}
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-7 lg:px-10">
        <TrustBar />

        <CollectionCards onSelectCategory={openCollection} />

        <NewSeasonBanner
          onExploreCollection={() => openCollection('Collections')}
        />

        <FooterPillars />
      </div>

      {collectionView && (
        <CollectionPage
          collectionName={collectionView}
          products={collectionProducts}
          totalBagCount={totalBagCount}
          selectedSizes={selectedSizes}
          onChangeCollection={openCollection}
          onSelectSize={(productId, size) =>
            setSelectedSizes((prev) => ({ ...prev, [productId]: size }))
          }
          onAddToCart={handleAddToCart}
          onOpenProduct={setActiveProduct}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onBack={closeCollection}
        />
      )}

      <ProductDetail
        product={activeProduct}
        chosenSize={
          activeProduct
            ? selectedSizes[activeProduct.id] ||
              activeProduct.sizes.find(
                (s) => !isSizeSoldOut(activeProduct, s)
              ) ||
              activeProduct.sizes[0]
            : null
        }
        onSelectSize={(productId, size) =>
          setSelectedSizes((prev) => ({ ...prev, [productId]: size }))
        }
        onAddToCart={handleAddToCart}
        onClose={() => setActiveProduct(null)}
      />

      <LookbookModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        onShopCategory={openCollection}
      />

      <SearchModal
        isOpen={isSearchOpen}
        searchQuery={searchQuery}
        onChangeQuery={setSearchQuery}
        onClose={() => setIsSearchOpen(false)}
        onSelectCategory={openCollection}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onSignIn={() => {
          setIsAccountOpen(false);
          showToast('Signed in to Morvex Privé');
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        totalBagCount={totalBagCount}
        bagSubtotal={bagSubtotal}
        onClose={() => setIsCartOpen(false)}
        onBrowseNewArrivals={() => {
          setIsCartOpen(false);
          openCollection('New In');
        }}
        onUpdateQty={updateCartQty}
        onCheckout={() => {
          setCart([]);
          setIsCartOpen(false);
          showToast('Thank you! Your MORVEX order has been placed.');
        }}
      />

      {toast && (
        <div
          key={toast}
          className="mv-toast fixed bottom-4 left-4 right-4 z-[70] rounded-full border border-[#e8d9c5]/35 bg-[#191615]/95 px-5 py-2.5 text-center text-[12px] text-white shadow-xl backdrop-blur-md sm:bottom-5 sm:left-auto sm:right-5 sm:text-left sm:text-[12.5px]"
          role="status"
          aria-live="polite"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
