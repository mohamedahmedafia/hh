import { useState, useEffect } from "react";
import { products, searchProducts } from "./data/products";
import { ProductCard } from "./components/ProductCard";
import { Cart } from "./components/Cart";
import { SmartConsultant } from "./components/SmartConsultant";
import { Product, CartItem, CategoryKey } from "./types";
import {
  ShoppingCart,
  Search,
  Sparkles,
  Phone,
  Clock,
  Briefcase,
  HelpCircle,
  FileText,
  BadgePercent,
  CheckCircle,
  Cpu,
  Bookmark,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from "lucide-react";

export default function App() {
  // Shopping Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("al_nokhba_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("all");

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConsultantOpen, setIsConsultantOpen] = useState(true); // Active sidebar on desktop by default
  const [showPromoBanner, setShowPromoBanner] = useState(true);

  // Sync cart to local storage
  useEffect(() => {
    localStorage.setItem("al_nokhba_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Get filtered products
  const displayProducts = searchProducts(searchQuery).filter(
    (p) => selectedCategory === "all" || p.category === selectedCategory
  );

  const cartTotalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalPrice = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const categoriesList = [
    { key: "all" as CategoryKey, label: "جميع الأجهزة" },
    { key: "refrigerators" as CategoryKey, label: "ثلاجات وديب فريزر" },
    { key: "washers" as CategoryKey, label: "غسالات وتجفيف" },
    { key: "screens" as CategoryKey, label: "شاشات وتلفاز" },
    { key: "cooling" as CategoryKey, label: "مكيفات وهواء" },
    { key: "small_appliances" as CategoryKey, label: "أجهزة مطبخ صغيرة" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-150 selection:text-slate-900">
      
      {/* Dynamic Header Promo Ribbon */}
      {showPromoBanner && (
        <div className="bg-amber-400 text-slate-950 font-bold text-[12px] px-4 py-2 text-center relative flex items-center justify-center gap-2 z-40 transition-all shadow-xs" style={{ direction: "rtl" }}>
          <BadgePercent className="w-4 h-4 animate-bounce" />
          <span>عروض التجهيز الماسي لعام ٢٠٢٦! خصومات تصل إلى ١٥٪ لكافة فئات الأجهزة عند الحجز المبدئي اليوم. كود الخصم: <span className="font-mono bg-white px-2 py-0.5 rounded-md text-amber-900 border border-amber-200">ELITE10</span></span>
          <button 
            onClick={() => setShowPromoBanner(false)} 
            className="absolute right-4 hover:opacity-80 p-1 cursor-pointer outline-hidden"
            title="إغلاق التنبيه"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Top Header Navigation */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-md transition-all duration-300" style={{ direction: "rtl" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-tr from-amber-600 to-amber-400 hover:rotate-12 duration-300 rounded-xl flex items-center justify-center font-black text-slate-950 text-xl tracking-tight shadow-md">
              ن
            </div>
            <div>
              <h1 className="font-black text-lg md:text-xl leading-none flex items-center gap-1.5">
                معرض النخبة <span className="text-[10px] text-amber-400 tracking-wider bg-slate-800 px-1.5 py-0.5 rounded-sm uppercase font-mono">Premium</span>
              </h1>
              <p className="text-[10px] text-slate-400 mt-1 font-medium font-sans">للأجهزة المنزلية والكهربائية الفاخرة</p>
            </div>
          </div>

          {/* Quick Business Hours Contacts (Desktop only) */}
          <div className="hidden lg:flex items-center gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2 font-medium">
              <Phone className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 block leading-none">تواصل مبيعات فوري</span>
                <span className="font-mono font-bold hover:text-white transition">+20 (010) 9988-7766</span>
              </div>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <Clock className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 block leading-none">مواعيد المعرض</span>
                <span>١٠:٠٠ ص - ١١:٠٠ م يومياً</span>
              </div>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 block leading-none">مقر المعرض الرئيسي</span>
                <span>ش البطل أحمد عبدالعزيز، المهندسين</span>
              </div>
            </div>
          </div>

          {/* Header Action Elements */}
          <div className="flex items-center gap-2">
            


            {/* Shopping Cart button trigger count */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="cursor-pointer bg-amber-500 hover:bg-amber-400 text-slate-900 font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 transition-all relative active:scale-95 shadow-md border border-amber-600/10 outline-hidden"
              id="btn-trigger-cart"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">سلة الحجز</span>
              <span className="bg-slate-950 text-white font-mono rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                {cartTotalQty}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Welcome banner */}
      <section className="bg-slate-950 text-white relative py-12 md:py-16 overflow-hidden border-b border-slate-900" style={{ direction: "rtl" }}>
        
        {/* Abstract background gradient decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl z-0" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-500/5 rounded-full filter blur-3xl z-0" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-2xl">
            {/* Elegant tiny line */}
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-3.5 py-1.5 text-xs text-amber-400 font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> صالة مبيعات متكاملة ومضمونة ومستمرة
            </div>

            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
              اطلب أفضل الأجهزة الكهربية بأسعار الكاش والتقسيط المريح!
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 font-medium">
              تصفّح ثلاجات، غسالات، شاشات ومكيفات بأعلى مواصفات توفير الطاقة (Inverter). استخدم مساعد المعاينة والذكاء الاصطناعي الذكي التفاعلي للحصول على المشورة الصادقة ومقارنة كفاءة الطاقة فورًا لشقتك.
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#catalog-section"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black px-6 py-3.5 rounded-xl transition-all shadow-lg active:scale-95 inline-flex items-center gap-1.5"
              >
                تصفح المنتجات المتوفرة فوريًا
              </a>
              <button
                onClick={() => {
                  setIsConsultantOpen(true);
                  setTimeout(() => {
                    document.getElementById("chat-input-text")?.focus();
                  }, 100);
                }}
                className="bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 text-xs font-bold px-5 py-3.5 rounded-xl transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                المستشار الذكي (البشمهندس أحمد) 🤖
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog and AI Sidebar Frame layout */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10" id="catalog-section" style={{ direction: "rtl" }}>
        
        {/* Dynamic Interactive Filter Box and Search Indices */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input widget */}
            <div className="relative flex-1">
              <span className="absolute right-3 top-3 text-slate-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="ابحث عن اسم الجهاز بماركته (مثلاً: ثلاجة سامسونج، غسالة إل جي، تكييف كاريير...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-2.5 text-xs text-right outline-hidden focus:border-amber-400 focus:bg-white duration-200 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute left-3 top-2.5 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick stats counter */}
            <div className="text-xs text-slate-500 font-semibold md:shrink-0">
              يظهر حالياً: <span className="text-slate-950 font-bold font-mono">{displayProducts.length}</span>جهاز متوفر للحجز الفوري
            </div>
          </div>

          {/* Categories tag ribbon */}
          <div className="flex items-center gap-1 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
            {categoriesList.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                id={`cat-btn-${cat.key}`}
                className={`cursor-pointer inline-block px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 outline-hidden border ${
                  selectedCategory === cat.key
                    ? "bg-slate-950 text-white border-slate-950 shadow-xs"
                    : "bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Layout Grid system */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Main Product Shelf - Left/Right relative sizing */}
          <div className={`transition-all duration-300 ${isConsultantOpen ? "lg:col-span-3" : "lg:col-span-4"}`}>
            {displayProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-xs">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-slate-800 text-base mb-1.5">لم نجد أي أجهزة مطابقة لطلبك وبحثك</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
                  جرب استخدام كلمات بحث بديلة مثل "توشيبا" أو "ثلاجة"، أو تفضل بمسألة البشمهندس أحمد في الركن الذكي لمساعدتك فورًا!
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="bg-slate-950 text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-amber-500 hover:text-slate-950 transition-all cursor-pointer"
                >
                  إعادة تعيين فلاتر البحث
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onAddToCart={handleAddToCart}
                    isInCart={cartItems.some((item) => item.product.id === prod.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Connected AI Consultant Sidebar - Accessible on desktop */}
          {isConsultantOpen && (
            <div className="lg:col-span-1 lg:sticky lg:top-24 h-[550px] lg:h-[600px] shadow-sm z-10 transition-all animate-fadeIn">
              <SmartConsultant onClose={() => setIsConsultantOpen(false)} />
            </div>
          )}
        </div>
      </main>

      {/* Slide-over floating Shopping Cart backdrop Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex justify-end z-50 animate-fadeIn" id="cart-drawer-backdrop">
          {/* Drawer target element panel */}
          <div className="w-full max-w-md h-full bg-white shadow-2xl relative animate-slideLeft">
            <Cart
              items={cartItems}
              onUpdateQuantity={handleUpdateCartQuantity}
              onRemoveItem={handleRemoveFromCart}
              onClearCart={handleClearCart}
              onClose={() => setIsCartOpen(false)}
            />
          </div>
          {/* Backdrop closer */}
          <div className="flex-1" onClick={() => setIsCartOpen(false)} />
        </div>
      )}

      {/* Absolute Bottom floating trigger for Assistant when closed */}
      {!isConsultantOpen && (
        <button
          onClick={() => setIsConsultantOpen(true)}
          className="cursor-pointer fixed bottom-6 left-6 bg-slate-900 border border-slate-800 hover:bg-amber-500 text-amber-400 hover:text-slate-950 p-4 rounded-full shadow-2xl z-40 transition-all duration-300 transform hover:scale-105 group"
          id="btn-consultant-bubble"
          title="مستشار الأجهزة الذكي بكفاءة الـ AI"
        >
          <div className="relative">
            <Cpu className="w-6 h-6 animate-spin-slow text-current" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-slate-900 shrink-0" />
          </div>
          <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 duration-200 transition-all whitespace-nowrap border border-slate-800 z-50 shadow-xs pointer-events-none">
            اسأل البشمهندس أحمد 🤖
          </span>
        </button>
      )}

      {/* Modern Compact Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-10 mt-16 border-t border-slate-800" style={{ direction: "rtl" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div>
            <div className="font-extrabold text-white text-sm mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> معرض النخبة الرقمي للأجهزة الكهربية
            </div>
            <p className="text-[11px] text-slate-500">حجز فوري ومعاينة للأجهزة المنزلية بضمان شامل ومجاني ١٠٠٪ في جمهورية مصر العربية.</p>
          </div>

          <div className="flex flex-wrap gap-4 text-[11px]">
            <a href="#catalog-section" className="hover:text-white duration-200">الأجهزة المتوفرة</a>
            <span className="text-slate-700">|</span>
            <span className="text-slate-500">ميزة الذكاء الاصطناعي مدعومة بـ Gemini-3.5-Flash</span>
            <span className="text-slate-700">|</span>
            <span>بناءً على معايير الكفاءة المصرية المعتمدة</span>
          </div>

          <div className="font-mono text-[11px] text-slate-500">
            © ٢٠٢٦ جميع الحقوق محفوظة لـ معرض النخبة.
          </div>
        </div>
      </footer>
    </div>
  );
}
