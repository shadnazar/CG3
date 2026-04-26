import React, { useEffect, useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { Star, ShoppingCart, ArrowRight, Truck, Shield, BadgeCheck, Heart, ChevronLeft, Sparkles, Eye, Flame, Award, Clock, Check } from 'lucide-react';
import { addToCart } from './Homepage';

const API = process.env.REACT_APP_BACKEND_URL;

/**
 * ConcernCategoryPage - shared component for /concern/:slug and /category/:slug routes
 * Decides which API to hit based on `mode` prop.
 */
export default function ConcernCategoryPage({ mode = 'concern' }) {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subFilter, setSubFilter] = useState('all'); // for concern page: filter by category

  useEffect(() => {
    setLoading(true);
    const url = mode === 'concern'
      ? `${API}/api/concerns/${slug}`
      : `${API}/api/categories/${slug}`;
    axios.get(url)
      .then(r => setData(r.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
    setSubFilter('all');
  }, [slug, mode]);

  const products = data?.products || [];
  const head = mode === 'concern' ? data?.concern : data?.category;

  // For concern page: extract categories present in matched products
  const subCategories = useMemo(() => {
    if (mode !== 'concern' || !products.length) return [];
    const set = new Set(products.map(p => p.category).filter(Boolean));
    return Array.from(set);
  }, [products, mode]);

  const visible = useMemo(() => {
    if (mode === 'concern' && subFilter !== 'all') {
      return products.filter(p => p.category === subFilter);
    }
    return products;
  }, [products, subFilter, mode]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!head) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p>Page not found.</p>
          <Link to="/" className="text-green-700 underline mt-2 inline-block">Back to home</Link>
        </div>
      </div>
    );
  }

  const accentFrom = head.accent_from || '#dcfce7';
  const accentTo = head.accent_to || '#bbf7d0';
  const accentText = head.accent_text || '#14532d';

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-50" data-testid={`${mode}-page`}>
      {/* HERO */}
      <section
        className="relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${accentFrom} 0%, ${accentTo} 100%)` }}
      >
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.5) 0%, transparent 60%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <Link to="/" className="inline-flex items-center gap-1 text-xs font-semibold mb-4 hover:underline" style={{ color: accentText }}>
            <ChevronLeft size={14} /> Back to home
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 lg:col-span-8">
              <p className="text-[11px] font-bold tracking-[0.3em] uppercase mb-2" style={{ color: accentText, opacity: 0.7 }}>
                {mode === 'concern' ? 'SHOP BY CONCERN' : 'CATEGORY'}
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-3" style={{ color: accentText }}>
                {head.icon && <span className="mr-2">{head.icon}</span>}
                {head.name}
              </h1>
              {head.tagline && (
                <p className="text-sm sm:text-base font-semibold mb-2" style={{ color: accentText, opacity: 0.85 }}>
                  {head.tagline}
                </p>
              )}
              {head.description && (
                <p className="text-sm sm:text-base max-w-2xl leading-relaxed" style={{ color: accentText, opacity: 0.75 }}>
                  {head.description}
                </p>
              )}
              <div className="flex items-center gap-2 mt-5 text-xs font-semibold flex-wrap">
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ color: accentText }}>
                  <BadgeCheck size={12} /> Dermatologist Tested
                </span>
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ color: accentText }}>
                  <Truck size={12} /> Free Shipping
                </span>
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ color: accentText }}>
                  <Shield size={12} /> 30-Day Return
                </span>
              </div>
            </div>
            {head.image && (
              <div className="md:col-span-5 lg:col-span-4">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden ring-4 ring-white/40 shadow-2xl">
                  <img src={head.image} alt={head.name} className="w-full h-full object-cover" />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* SUB-CATEGORY FILTER (concern page only) */}
        {mode === 'concern' && subCategories.length > 1 && (
          <div className="mb-6">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-green-700 mb-2">Browse by product type</p>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setSubFilter('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  subFilter === 'all' ? 'bg-green-700 text-white shadow-md shadow-green-900/20' : 'bg-white text-gray-700 border border-green-100 hover:border-green-300'
                }`}
                data-testid="sub-filter-all"
              >
                All Products
              </button>
              {subCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSubFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide capitalize transition-all ${
                    subFilter === cat ? 'bg-green-700 text-white shadow-md shadow-green-900/20' : 'bg-white text-gray-700 border border-green-100 hover:border-green-300'
                  }`}
                  data-testid={`sub-filter-${cat}`}
                >
                  {cat.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCT GRID */}
        <div className="flex items-end justify-between mb-4">
          <h2 className="font-heading text-xl sm:text-2xl font-black text-gray-900">
            {visible.length} product{visible.length === 1 ? '' : 's'}
            {mode === 'concern' ? ' for ' : ' in '}
            <span className="text-green-700">{head.name}</span>
          </h2>
          <Link to="/shop" className="text-xs font-bold text-green-700 hover:underline hidden sm:flex items-center gap-1">
            View entire shop <ArrowRight size={13} />
          </Link>
        </div>

        {visible.length === 0 ? (
          <div className="bg-white border border-green-100 rounded-2xl p-10 text-center text-sm text-gray-500">
            No products yet for this {mode === 'concern' ? 'concern' : 'category'}. Check back soon!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
            {visible.map(product => <ProductCard key={product.slug} product={product} />)}
          </div>
        )}
      </div>
    </div>
  );
}


/**
 * Reusable Product Card — same trust-rich design as ShopPage
 */
export function ProductCard({ product, compact = false }) {
  const orders = useMemo(() => Math.floor(Math.random() * 40) + 30, [product.slug]); // eslint-disable-line
  const piecesLeft = useMemo(() => Math.floor(Math.random() * 20) + 5, [product.slug]); // eslint-disable-line
  const viewing = useMemo(() => Math.floor(Math.random() * 20) + 8, [product.slug]); // eslint-disable-line
  const stockPct = Math.min(100, Math.max(8, Math.round((piecesLeft / 30) * 100)));
  const isLowStock = piecesLeft <= 10;
  const isHotSeller = orders >= 50;

  return (
    <div
      className="group relative bg-white rounded-3xl ring-1 ring-gray-200/70 hover:ring-green-300 overflow-hidden hover:shadow-[0_20px_60px_-15px_rgba(34,197,94,0.25)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col"
      data-testid={`product-card-${product.slug}`}
    >
      {product.is_to_be_launched ? (
        <div className="bg-gradient-to-r from-green-700 to-green-800 text-white text-[10px] font-black px-3 py-1.5 text-center tracking-[0.18em] flex items-center justify-center gap-1.5 uppercase">
          <Clock size={11} />
          {product.days_to_launch != null ? `Launching in ${product.days_to_launch} day${product.days_to_launch === 1 ? '' : 's'}` : 'Coming Soon'}
        </div>
      ) : (
        <div className="flex items-stretch text-[10px] font-black tracking-[0.18em] uppercase">
          {product.badge === 'Bestseller' && (
            <div className="flex-1 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-amber-950 px-3 py-1.5 text-center flex items-center justify-center gap-1.5">
              <Award size={11} /> #1 Bestseller
            </div>
          )}
          {product.badge === 'New Launch' && (
            <div className="flex-1 bg-green-700 text-white px-3 py-1.5 text-center flex items-center justify-center gap-1.5">
              <Sparkles size={11} /> New Launch
            </div>
          )}
          {!product.badge && (
            <div className="flex-1 bg-green-50 text-green-800 px-3 py-1.5 text-center flex items-center justify-center gap-1.5">
              <BadgeCheck size={11} /> Dermatologist Tested
            </div>
          )}
          {product.badge && product.badge !== 'Bestseller' && product.badge !== 'New Launch' && (
            <div className="flex-1 bg-green-50 text-green-800 px-3 py-1.5 text-center flex items-center justify-center gap-1.5">
              <BadgeCheck size={11} /> {product.badge}
            </div>
          )}
        </div>
      )}

      <div className="absolute top-10 left-3 z-10 flex flex-col gap-1.5 items-start">
        {!product.is_to_be_launched && product.discount_percent > 0 && (
          <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-md tracking-wide">
            -{product.discount_percent}%
          </span>
        )}
        {isHotSeller && !product.is_to_be_launched && (
          <span className="bg-orange-500/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md flex items-center gap-1">
            <Flame size={10} className="fill-white" /> Hot
          </span>
        )}
      </div>
      <button aria-label="Wishlist" className="absolute top-10 right-3 z-10 w-8 h-8 rounded-full bg-white/95 backdrop-blur ring-1 ring-gray-200 flex items-center justify-center text-gray-300 hover:text-rose-500 hover:bg-white hover:ring-rose-200 transition-all group-hover:scale-110">
        <Heart size={14} />
      </button>

      <Link to={`/product/${product.slug}`} className="block">
        <div className="aspect-square bg-gradient-to-br from-stone-50 via-white to-green-50/50 flex items-center justify-center p-6 sm:p-7 relative overflow-hidden">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(34,197,94,0.10) 0%, transparent 65%)' }} />
          {product.images?.[0] ? (
            <img src={product.images[0]} alt={product.short_name} loading="lazy" className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-lg" />
          ) : (
            <Sparkles className="w-12 h-12 text-green-200" />
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 mb-1.5">
          <div className="flex">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={12} className={i <= Math.floor(product.rating || 4.8) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
            ))}
          </div>
          <span className="text-[11px] font-bold text-gray-700">{(product.rating || 4.8).toFixed(1)}</span>
          <span className="text-[11px] text-gray-400">({product.reviews_count?.toLocaleString() || '0'})</span>
        </div>

        <Link to={`/product/${product.slug}`}>
          <h3 className="font-bold text-gray-900 text-[15px] leading-snug mb-1 group-hover:text-green-700 line-clamp-2 transition-colors min-h-[40px]">
            {product.short_name}
          </h3>
        </Link>
        <p className="text-[11px] text-gray-500 line-clamp-1 mb-3">
          {product.key_ingredients || 'Clinically formulated'}
        </p>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-black text-gray-900 tracking-tight">₹{product.prepaid_price}</span>
          <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>
          {product.discount_percent > 0 && (
            <span className="text-[11px] font-black text-green-700 ml-auto">SAVE ₹{product.mrp - product.prepaid_price}</span>
          )}
        </div>

        {!product.is_to_be_launched && (
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg px-2.5 py-1.5 mb-3 flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check size={9} className="text-white" strokeWidth={3} />
            </div>
            <p className="text-[11px] text-amber-900 font-semibold leading-tight">
              Get for ₹{product.prepaid_price - 50} with <span className="font-mono font-black bg-white px-1 py-0.5 rounded text-[10px]">WELCOME50</span>
            </p>
          </div>
        )}

        {!product.is_to_be_launched && !compact && (
          <div className="mb-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-semibold">
              <span className="text-gray-600 flex items-center gap-1"><Eye size={10} className="text-green-600" /> {viewing} viewing</span>
              <span className={`font-bold ${isLowStock ? 'text-red-600' : 'text-green-700'}`}>Only {piecesLeft} left</span>
            </div>
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all ${isLowStock ? 'bg-gradient-to-r from-red-400 to-red-500' : 'bg-gradient-to-r from-green-400 to-green-600'}`} style={{ width: `${stockPct}%` }} />
            </div>
            <p className="text-[10px] text-gray-500 flex items-center gap-1">
              <Check size={10} className="text-green-600" strokeWidth={3} /> {orders}+ sold this week
            </p>
          </div>
        )}

        {product.is_to_be_launched ? (
          <button disabled className="mt-auto w-full bg-gray-100 text-gray-400 text-sm font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
            <Clock size={15} /> Coming Soon
          </button>
        ) : (
          <button
            onClick={() => addToCart(product.slug)}
            className="mt-auto group/btn relative w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-sm font-black py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-green-700/20 hover:shadow-lg hover:shadow-green-700/35 hover:-translate-y-0.5"
            data-testid={`add-cart-${product.slug}`}
          >
            <ShoppingCart size={15} />
            <span className="tracking-wide">ADD TO CART</span>
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </button>
        )}

        <div className="mt-2.5 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[9px] font-semibold text-gray-500">
          <span className="flex items-center gap-0.5"><Truck size={10} className="text-green-600" /> Free ship</span>
          <span className="flex items-center gap-0.5"><Shield size={10} className="text-green-600" /> 30-day</span>
          <span className="flex items-center gap-0.5"><BadgeCheck size={10} className="text-green-600" /> COD</span>
        </div>
      </div>
    </div>
  );
}
