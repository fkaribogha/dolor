import { useEffect, useState } from 'react';
import { INITIAL_BAG_SEED, getProductById } from './data/products';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ShowroomView } from './components/ShowroomView';
import { ShopAllView } from './components/ShopAllView';
import { ProductDetailsView } from './components/ProductDetailsView';
import { AboutView } from './components/AboutView';
import { QuickViewModal } from './components/QuickViewModal';
import { BagDrawer } from './components/BagDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AccountModal } from './components/AccountModal';
import type { AppView, CartItem, CurrencyCode, OrderRecord, Product, ProductCategory } from './types/store';
import { BuyTemplateButton } from './components/BuyTemplateButton';

const STORAGE_KEYS = {
  bag: 'dolor_bag_v1',
  wishlist: 'dolor_wishlist_v1',
  currency: 'dolor_currency_v1',
  orders: 'dolor_orders_v1',
};

const CURRENCY_ORDER: CurrencyCode[] = ['NGN', 'USD', 'GBP', 'EUR'];

function loadInitialBag(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.bag);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }

  const seedProduct = getProductById(INITIAL_BAG_SEED.productId);
  if (!seedProduct) return [];
  return [
    {
      key: `${seedProduct.id}__${INITIAL_BAG_SEED.color}__${INITIAL_BAG_SEED.size}`,
      productId: seedProduct.id,
      title: seedProduct.title,
      imageUrl: seedProduct.imageUrl,
      priceNgn: seedProduct.priceNgn,
      color: INITIAL_BAG_SEED.color,
      size: INITIAL_BAG_SEED.size,
      quantity: 1,
    },
  ];
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

export default function App() {
  const [view, setView] = useState<AppView>('showroom');
  const [previousView, setPreviousView] = useState<AppView>('shop');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [shopPage, setShopPage] = useState(1);
  const [activeProductId, setActiveProductId] = useState<string>('camel-coat');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);

  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    loadFromStorage<CurrencyCode>(STORAGE_KEYS.currency, 'NGN')
  );
  const [bagItems, setBagItems] = useState<CartItem[]>(() => loadInitialBag());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );

  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bagItems));
    } catch {
      // ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {
      // ignore
    }
  }, [currency]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = (message: string) => setToast(message);

  const handleNavigate = (nextView: AppView, category?: ProductCategory) => {
    if (category) {
      setSelectedCategory(category);
      setShopPage(1);
    }
    if (nextView === 'shop' && view !== 'shop') {
      setShopPage(1);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (product: Product) => {
    if (view !== 'product') {
      setPreviousView(view);
    }
    setActiveProductId(product.id);
    setQuickViewProduct(null);
    setView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCycleCurrency = () => {
    setCurrency((prev) => {
      const idx = CURRENCY_ORDER.indexOf(prev);
      const next = CURRENCY_ORDER[(idx + 1) % CURRENCY_ORDER.length];
      showToast(`Prices displayed in ${next}`);
      return next;
    });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const product = getProductById(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.shortTitle} from wishlist`);
        return prev.filter((id) => id !== productId);
      } else {
        if (product) showToast(`Saved ${product.shortTitle} to wishlist`);
        return [...prev, productId];
      }
    });
  };

  const handleAddToBag = ({
    product,
    color,
    size,
    imageUrl,
  }: {
    product: Product;
    color: string;
    size: string;
    imageUrl: string;
  }) => {
    const key = `${product.id}__${color}__${size}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          imageUrl,
          priceNgn: product.priceNgn,
          color,
          size,
          quantity: 1,
        },
      ];
    });
    setQuickViewProduct(null);
    setWishlistOpen(false);
    setBagOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (
    orderInput: Omit<OrderRecord, 'id' | 'dateLabel'>
  ): OrderRecord => {
    const nextNum = 1042 + orders.length;
    const newOrder: OrderRecord = {
      ...orderInput,
      id: `DLR-${nextNum}`,
      dateLabel: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setBagItems([]);
    return newOrder;
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeProduct = getProductById(activeProductId) ?? getProductById('camel-coat')!;

  return (
    <div className="relative min-h-screen w-full showroom-grain bg-showroom-mist text-light-on-surface flex flex-col justify-between overflow-x-clip">
      <Header
        currentView={view}
        bagCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        variant={view === 'product' ? 'product' : 'default'}
        onCloseProduct={() => setView(previousView === 'product' ? 'shop' : previousView)}
      />

      {view === 'showroom' && (
        <ShowroomView
          currency={currency}
          isOrbitPaused={isOrbitPaused}
          onSelectProduct={(product) => setQuickViewProduct(product)}
        />
      )}

      {(view === 'shop' || view === 'new-arrivals') && (
        <ShopAllView
          mode={view}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={handleOpenProduct}
          onNavigate={handleNavigate}
          page={shopPage}
          onPageChange={setShopPage}
        />
      )}

      {view === 'product' && (
        <ProductDetailsView
          product={activeProduct}
          currency={currency}
          isWishlisted={wishlistIds.includes(activeProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
          onSelectRelated={handleOpenProduct}
        />
      )}

      {view === 'about' && <AboutView onNavigate={handleNavigate} />}

      {view !== 'product' && (
        <Footer
          currentView={view}
          currency={currency}
          onCycleCurrency={handleCycleCurrency}
          onNavigate={handleNavigate}
          isOrbitPaused={isOrbitPaused}
          onToggleOrbit={() => setIsOrbitPaused((prev) => !prev)}
        />
      )}

      {/* Overlays & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onViewFullDetails={handleOpenProduct}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        currency={currency}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onExploreShop={() => handleNavigate('shop', 'all')}
      />

      <SearchOverlay
        open={searchOpen}
        currency={currency}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleOpenProduct}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        currency={currency}
        onClose={() => setWishlistOpen(false)}
        onRemove={(id) => handleToggleWishlist(id)}
        onOpenProduct={handleOpenProduct}
        onMoveToBag={(product) =>
          handleAddToBag({
            product,
            color: product.colorways[0]?.name ?? 'Signature',
            size: product.sizes[0] ?? 'One Size',
            imageUrl: product.imageUrl,
          })
        }
      />

      {/* Fixed Right-Side Buy Template Button across all pages & viewports */}
      <BuyTemplateButton />

      <AccountModal
        open={accountOpen}
        orders={orders}
        currency={currency}
        onClose={() => setAccountOpen(false)}
        onShopAll={() => handleNavigate('shop', 'all')}
      />

      {/* Quiet Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-[11px] uppercase tracking-[0.08em] shadow-md whitespace-nowrap animate-panel-enter"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
