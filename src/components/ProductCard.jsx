// ============================================================
// ProDash — ProductCard Component
// ============================================================
// COURSE NOTE (Section 3):
//   The "Add to Cart" button currently does nothing.
//   In Section 3 we will create a Zustand cartStore and wire
//   this button to call:  useCartStore.getState().addItem(product)
// ============================================================

// Badge color map
const BADGE_COLORS = {
  NEW:  "bg-indigo-600 text-white",
  SALE: "bg-rose-400 text-white",
  HOT:  "bg-amber-400 text-white",
};

const IconPlus = () => (
  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default function ProductCard({ product }) {
  const { emoji, bgGradient, badge, category, name, description, price, oldPrice } = product;

  // TODO (Section 3): Replace this with useCartStore
  const handleAddToCart = () => {
    console.log("TODO: wire up Zustand cartStore — addItem(product)");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-200/80 group">

      {/* Product image area */}
      <div
        className="h-40 w-full flex items-center justify-center relative"
        style={{ background: bgGradient }}
      >
        <span className="text-5xl">{emoji}</span>
        {badge && (
          <span className={`absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md ${BADGE_COLORS[badge] ?? "bg-slate-700 text-white"}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Product body */}
      <div className="p-4">
        <p className="text-[11px] font-semibold text-indigo-500 uppercase tracking-wide mb-1">
          {category}
        </p>
        <h3 className="text-sm font-bold text-slate-800 mb-1" style={{ fontFamily: "Sora, sans-serif" }}>
          {name}
        </h3>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">{description}</p>

        <div className="flex items-center justify-between">
          {/* Price */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-slate-900" style={{ fontFamily: "Sora, sans-serif" }}>
              {price}
            </span>
            {oldPrice && (
              <span className="text-xs text-slate-400 line-through">{oldPrice}</span>
            )}
          </div>

          {/* Add to Cart — TODO Section 3 */}
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
          >
            <IconPlus />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
