import React, { useState } from "react";
import { CartItem, OrderDetails } from "../types";
import { ShoppingCart, Trash2, Plus, Minus, FileText, CheckCircle, Percent, MapPin, Phone, User, Receipt, X } from "lucide-react";

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onClose: () => void;
}

export const Cart: React.FC<CartProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onClose,
}) => {
  const [formData, setFormData] = useState<OrderDetails>({
    fullName: "",
    phone: "",
    city: "القاهرة",
    address: "",
    paymentMethod: "cash",
  });

  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "receipt">("cart");
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage
  const [receiptNumber, setReceiptNumber] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * (appliedDiscount / 100);
  const total = subtotal - discountAmount;

  const handleApplyPromo = () => {
    // Elegant Easter Eggs promo codes for users
    const code = discountCode.trim().toUpperCase();
    if (code === "ELITE10" || code === "ALNokhba" || code === "EGYPT") {
      setAppliedDiscount(10);
      alert("🎉 تَمّ تطبيق كود الخصم الماسي بنجاح! خصم ١٠٪ على إجمالي مشترياتك.");
    } else if (code === "BRIDE15" || code === "عروسة") {
      setAppliedDiscount(15);
      alert("👰 مبارك أحلى عروسين! خصم ١٥٪ خصيصاً لتجهيز شقتكم من معرضنا.");
    } else {
      alert("❌ عذراً، هذا الكود غير مدرج في عروضنا حالياً. يمكن البشمهندس أحمد يقدر يساعدك بكود جديد في الشات!");
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert("يرجى ملء جميع الحقول لتسجيل طلب المعاينة وحجز الأجهزة.");
      return;
    }
    // Generate simulated billing info
    const randomSerial = `NOK-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptNumber(randomSerial);
    setCheckoutStep("receipt");
  };

  const resetAll = () => {
    onClearCart();
    setCheckoutStep("cart");
    setAppliedDiscount(0);
    setDiscountCode("");
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-slate-50" style={{ direction: "rtl" }}>
      {/* Drawer Header */}
      <div className="bg-slate-900 text-white p-5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500 rounded-xl text-slate-950">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-lg">سلة النخبة للأجهزة</h2>
            <p className="text-xs text-slate-400">تحتوي على ({items.length}) من الأجهزة</p>
          </div>
        </div>
        <button
          onClick={onClose}
          id="btn-close-cart-drawer"
          className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {checkoutStep === "cart" && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300">
                <ShoppingCart className="w-10 h-10" />
              </div>
              <h3 className="text-slate-800 font-bold text-base mb-1">سلتك خالية تماماً</h3>
              <p className="text-xs text-slate-500 max-w-xs mb-6">
                تصفح أجهزة المعرض وأضف الأفضل منها لبيتك للبدء في طلب الأسعار!
              </p>
              <button
                onClick={onClose}
                className="cursor-pointer bg-slate-950 text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-amber-500 hover:text-slate-950 transition-all active:scale-95 shadow-sm"
              >
                تصفح المنتجات الآن
              </button>
            </div>
          ) : (
            <>
              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="bg-white border border-slate-100 rounded-2xl p-3 flex gap-3 shadow-xs items-center"
                    id={`cart-item-${item.product.id}`}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl shrink-0 border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1">
                      <h4 className="text-slate-900 font-bold text-xs line-clamp-1">{item.product.name}</h4>
                      <p className="text-[10px] text-slate-500 mb-1.5">{item.product.brand}</p>
                      <div className="text-[13px] font-mono font-bold text-slate-900">
                        {item.product.price.toLocaleString("ar-EG")}{" "}
                        <span className="text-[10px] font-sans text-slate-500">ج.م</span>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex flex-col items-center gap-1.5 shrink-0 ml-1">
                      <div className="flex items-center border border-slate-100 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 bg-white hover:bg-slate-100 text-slate-600 transition-all font-bold outline-hidden"
                          id={`qty-minus-${item.product.id}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold font-mono text-slate-800">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 bg-white hover:bg-slate-100 text-slate-600 transition-all font-bold outline-hidden"
                          id={`qty-plus-${item.product.id}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-all"
                        id={`btn-remove-${item.product.id}`}
                        title="إزالة الجهاز"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo & Summary section */}
              <div className="bg-white border-t border-slate-100 p-5 mt-auto shadow-lg space-y-4">
                {/* Promo Input */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute right-3 top-2.5 text-slate-400">
                      <Percent className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="كود خصم (مثال: ELITE10 أو عروسة)"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-right outline-hidden focus:border-amber-400 duration-200 font-medium"
                      id="input-promo-code"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="cursor-pointer bg-slate-150 hover:bg-slate-200 text-slate-800 font-bold text-xs px-4 rounded-xl transition-all border border-slate-200"
                    id="btn-apply-promo"
                  >
                    تطبيق
                  </button>
                </div>

                {/* Billing Summary */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>إجمالي ثمن الأجهزة الفعلي:</span>
                    <span className="font-mono font-bold">{subtotal.toLocaleString("ar-EG")} ج.م</span>
                  </div>

                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                      <span>خصم العروض الحصري ({appliedDiscount}%):</span>
                      <span className="font-mono leading-none">- {discountAmount.toLocaleString("ar-EG")} ج.م</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-900 font-black text-sm pt-2 border-t border-slate-100">
                    <span>القيمة الإجمالية للمعاينة والحجز:</span>
                    <span className="font-mono text-base text-amber-600">
                      {total.toLocaleString("ar-EG")} ج.م
                    </span>
                  </div>
                </div>

                {/* Checkout trigger */}
                <button
                  onClick={() => setCheckoutStep("form")}
                  className="cursor-pointer w-full bg-slate-950 font-sans tracking-wide hover:bg-slate-900 text-white font-bold text-sm py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-sm flex items-center justify-center gap-2"
                  id="btn-go-to-checkout"
                >
                  <FileText className="w-5 h-5 text-amber-500" /> إتمام وحجز سلة الأجهزة
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {checkoutStep === "form" && (
        <div className="flex-1 flex flex-col p-5 bg-white overflow-y-auto">
          <h3 className="font-black text-slate-900 text-base mb-1">سجل معلومات التسليم والمعاينة</h3>
          <p className="text-xs text-slate-500 mb-6">
            سيتم حجز الأجهزة فوريًا في المعرض، وسيقوم مسؤول المبيعات بالتواصل معك لبدء الشحن وضمان سلامة التركيب.
          </p>

          <form onSubmit={handleCheckoutSubmit} className="space-y-4 flex-1">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">الاسم الكامل لراغب الحجز *</label>
              <div className="relative">
                <span className="absolute right-3 top-2.5 text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="الاسم ثلاثي أو ثنائي"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2.5 text-xs text-right outline-hidden focus:border-amber-400 focus:bg-white duration-200 font-medium"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">رقم الموبايل للتواصل والدليفري *</label>
              <div className="relative page-dir">
                <span className="absolute right-3 top-2.5 text-slate-400">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  required
                  placeholder="01xxxxxxxxx (رقم هاتف مصري)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2.5 text-xs text-right outline-hidden focus:border-amber-400 focus:bg-white duration-200 font-mono"
                />
              </div>
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">المحافظة / المدينة</label>
              <div className="relative">
                <span className="absolute right-3 top-2.5 text-slate-400">
                  <MapPin className="w-4 h-4" />
                </span>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2.5 text-xs text-right outline-hidden focus:border-amber-400 focus:bg-white duration-200 font-medium appearance-none"
                >
                  <option value="القاهرة">القاهرة</option>
                  <option value="الجيزة">الجيزة</option>
                  <option value="الإسكندرية">الإسكندرية</option>
                  <option value="القليوبية">القليوبية</option>
                  <option value="الغربية">الغربية</option>
                  <option value="المنوفية">المنوفية</option>
                  <option value="الدقهلية">الدقهلية</option>
                  <option value="الشرقية">الشرقية</option>
                  <option value="البحيرة">البحيرة</option>
                  <option value="أسيوط">أسيوط</option>
                  <option value="سوهاج">سوهاج</option>
                  <option value="المنيا">المنيا</option>
                  <option value="قنا">قنا</option>
                  <option value="محافظة أخرى">محافظة أخرى...</option>
                </select>
              </div>
            </div>

            {/* Delivery address */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">العنوان التفصيلي للتسليم والمعاينة *</label>
              <textarea
                required
                rows={3}
                placeholder="اسم الشارع، رقم العمارة، رقم الشقة، علامة مميزة"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-right outline-hidden focus:border-amber-400 focus:bg-white duration-200 font-medium resize-none"
              />
            </div>

            {/* Payment Method */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">خيار حجز السداد</label>
              <div className="grid grid-cols-2 gap-2">
                <label className={`cursor-pointer border rounded-xl p-3 flex flex-col gap-1 text-center transition-all ${
                  formData.paymentMethod === "cash"
                    ? "border-amber-400 bg-amber-50/55"
                    : "border-slate-200 hover:border-slate-300"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={formData.paymentMethod === "cash"}
                    onChange={() => setFormData({ ...formData, paymentMethod: "cash" })}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-950">نقدًا عند الاستلام</span>
                  <span className="text-[10px] text-slate-500">سداد الكاش لمعاينة الأجهزة</span>
                </label>
                <label className={`cursor-pointer border rounded-xl p-3 flex flex-col gap-1 text-center transition-all ${
                  formData.paymentMethod === "card_on_delivery"
                    ? "border-amber-400 bg-amber-50/55"
                    : "border-slate-200 hover:border-slate-300"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card_on_delivery"
                    checked={formData.paymentMethod === "card_on_delivery"}
                    onChange={() => setFormData({ ...formData, paymentMethod: "card_on_delivery" })}
                    className="sr-only"
                  />
                  <span className="text-xs font-bold text-slate-950">فيزا مع المندوب</span>
                  <span className="text-[10px] text-slate-500">الدفع بالبطاقات الائتمانية</span>
                </label>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex gap-2">
              <button
                type="submit"
                className="cursor-pointer flex-1 bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-xs"
              >
                حفظ الحجز واستخراج الفاتورة
              </button>
              <button
                type="button"
                onClick={() => setCheckoutStep("cart")}
                className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 rounded-xl transition-all border border-slate-200"
              >
                رجوع
              </button>
            </div>
          </form>
        </div>
      )}

      {checkoutStep === "receipt" && (
        <div className="flex-1 flex flex-col p-6 bg-slate-100/30 overflow-y-auto">
          <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-5 shadow-sm space-y-4 text-center select-all">
            <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
            
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">تم تسجيل حجز الأجهزة بنجاح!</h3>
              <p className="text-xs text-slate-500 mt-1">تعد هذه الورقة إثبات حجز مبدئي من معرض النخبة</p>
            </div>

            {/* Stamp Barcode */}
            <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5 text-center font-mono text-xs text-slate-700 border border-slate-100">
              <div className="font-sans text-[11px] text-slate-500">الرقم المرجعي للحجز المباشر:</div>
              <div className="font-extrabold text-slate-900 text-sm">{receiptNumber}</div>
              <div className="text-[9px] text-slate-400">★★ تم الختم بختم المبيعات المعتمد ★★</div>
            </div>

            {/* Purchaser Summary */}
            <div className="text-right text-xs space-y-2 border-t border-b border-slate-100 py-3">
              <div className="flex justify-between">
                <span className="text-slate-500">حاجز الأجهزة:</span>
                <span className="font-bold text-slate-900">{formData.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">رقم الهاتف الأساسي:</span>
                <span className="font-mono font-bold text-slate-900">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">جهة ومحل التسليم:</span>
                <span className="font-bold text-slate-900">{formData.city}، {formData.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">طريقة سداد الفاتورة:</span>
                <span className="font-bold text-amber-600">
                  {formData.paymentMethod === "cash" ? "عبر الكاش عند الاستلام" : "بالفيزا مع مندوب الفنيين"}
                </span>
              </div>
            </div>

            {/* Products brief list */}
            <div className="text-right text-xs space-y-1.5">
              <div className="font-bold text-slate-800 mb-1 text-xs">قائمة الأجهزة الفنية بالحجز:</div>
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-slate-600 text-[11px]">
                  <span>• {item.product.name} (عدد {item.quantity})</span>
                  <span className="font-mono font-bold">{(item.product.price * item.quantity).toLocaleString("ar-EG")} ج.م</span>
                </div>
              ))}
              <div className="flex justify-between text-slate-900 font-extrabold border-t border-dashed border-slate-200 pt-2 text-xs">
                <span>الإجمالي النهائي المستحق:</span>
                <span className="font-mono text-sm text-emerald-700">{total.toLocaleString("ar-EG")} ج.م</span>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-medium italic pt-2 leading-relaxed">
              * سيقوم المهندس المختص من صالة المبيعات للاتصال وتأكيد التفاصيل خلال ٣٠ دقيقة. شكراً لثقتكم بنخبتنا!
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button
              onClick={resetAll}
              className="cursor-pointer w-full bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-xs py-3 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4 text-emerald-400" /> إغلاق وتأكيد الحجز بنجاح
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
