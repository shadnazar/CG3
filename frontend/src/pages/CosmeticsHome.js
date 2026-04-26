import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Star, ShoppingCart, ArrowRight, ChevronRight, Heart, Award, Flame, Sparkles, Truck, BadgeCheck } from 'lucide-react';
import { ProductCard } from './ConcernCategoryPage';

const API = process.env.REACT_APP_BACKEND_URL;

/**
 * CosmeticsHome — niche home for /cosmetics.
 * Shows the full makeup line: lipstick, eye makeup, brow, face makeup.
 *  - Editorial hero
 *  - Shop by Makeup Category (Lipstick / Eye / Brow / Face)
 *  - Bestsellers strip
 *  - Lookbook / story strip
 */
export default function CosmeticsHome() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/api/products?niche=cosmetics`),
      axios.get(`${API}/api/categories`),
    ])
      .then(([p, c]) => {
        setProducts(p.data || []);
        setCategories((c.data || []).filter(x => x.group === 'cosmetics' && x.slug !== 'cosmetics-makeup'));
      })
      .finally(() => setLoading(false));
  }, []);

  const bestsellers = useMemo(() => {
    return [...products].sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0)).slice(0, 5);
  }, [products]);

  return (
    <div className="bg-gradient-to-b from-rose-50/30 via-white to-stone-50/40" data-testid="cosmetics-home">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50/50">
        <div className="absolute inset-0 opacity-50 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 88% 12%, rgba(244,114,182,0.28) 0%, transparent 55%), radial-gradient(circle at 12% 88%, rgba(251,146,60,0.18) 0%, transparent 50%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur ring-1 ring-rose-200 px-3 py-1 rounded-full mb-4">
                <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse" />
                <span className="text-[10px] font-black tracking-[0.3em] text-rose-900 uppercase">Cosmetics &amp; Makeup</span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] text-rose-950 tracking-tight mb-4">
                Beauty meets<br/>
                <span className="italic text-rose-700">skincare actives.</span>
              </h1>
              <p className="text-base sm:text-lg text-rose-900/80 max-w-xl leading-relaxed mb-6">
                Buildable colour, weightless wear, and skin-loving ingredients. Every product is formulated with hyaluronic acid, vitamin E, or SPF.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="#cosmetics-best" className="bg-rose-700 hover:bg-rose-800 text-white px-6 py-3 rounded-full font-bold text-sm tracking-wide flex items-center gap-2 shadow-lg shadow-rose-900/20 hover:-translate-y-0.5 transition-all" data-testid="cosmetics-shop-now">
                  Shop the edit <ArrowRight size={16} />
                </Link>
                <Link to="/category/lipstick" className="bg-white/85 backdrop-blur ring-1 ring-rose-300 text-rose-900 hover:bg-white px-6 py-3 rounded-full font-bold text-sm tracking-wide flex items-center gap-2 transition-all">
                  💋 Try our lipstick range
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 text-xs font-semibold text-rose-900/80">
                <span className="flex items-center gap-1.5"><BadgeCheck size={14} className="text-rose-700" /> Cruelty-free &amp; vegan</span>
                <span className="flex items-center gap-1.5"><Award size={14} className="text-rose-700" /> Skincare-infused</span>
                <span className="flex items-center gap-1.5"><Truck size={14} className="text-rose-700" /> Free shipping</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/40">
                  <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=80" alt="Lipstick" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-3">
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-xl ring-4 ring-white/40">
                    <img src="https://images.unsplash.com/photo-1583241800698-9c2e3a7b8ba8?auto=format&fit=crop&w=900&q=80" alt="Eye makeup" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl ring-4 ring-white/40">
                    <img src="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=80" alt="Brow" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY MAKEUP CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center mb-8">
          <p className="text-[11px] font-bold tracking-[0.4em] text-rose-700 uppercase mb-2">Shop by face zone</p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight">
            The <span className="italic text-rose-700">Makeup</span> Edit
          </h2>
          <p className="text-sm text-gray-500 mt-2 max-w-xl mx-auto">
            Lip · Eye · Brow · Face — color that loves your skin.
          </p>
        </div>
        {categories.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-sm text-gray-500 ring-1 ring-rose-100">Categories loading…</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
            {categories.map(c => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="group relative rounded-3xl overflow-hidden aspect-[3/4] hover:-translate-y-1 transition-all duration-500 hover:shadow-2xl bg-gradient-to-br from-rose-100 to-pink-50"
                data-testid={`makeup-cat-${c.slug}`}
              >
                {c.image && (
                  <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/65 via-rose-900/20 to-transparent" />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-base sm:text-lg shadow-md">
                  {c.icon}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <h3 className="font-heading font-black text-white text-base sm:text-lg leading-tight mb-0.5">{c.name}</h3>
                  <p className="text-[10px] sm:text-[11px] text-white/85 line-clamp-1 mb-2">{c.tagline}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-white bg-white/15 backdrop-blur px-2 py-1 rounded-full ring-1 ring-white/30 group-hover:bg-white group-hover:text-rose-800 transition-colors">
                    Shop now <ChevronRight size={11} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* BESTSELLERS */}
      <section id="cosmetics-best" className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 sm:pb-14 scroll-mt-24">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.4em] text-rose-700 uppercase mb-1.5 flex items-center gap-2">
              <Flame size={13} className="fill-rose-700" /> Most-loved
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight">
              Makeup <span className="italic text-rose-700">Bestsellers</span>
            </h2>
            <p className="text-sm text-gray-500 mt-1">High-impact pigment · Skincare-infused</p>
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 animate-pulse">
            {[...Array(5)].map((_, i) => <div key={i} className="aspect-[3/5] bg-gradient-to-br from-rose-100 to-pink-100 rounded-3xl" />)}
          </div>
        ) : bestsellers.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-sm text-gray-500 ring-1 ring-rose-100">No bestsellers yet — check back soon.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {bestsellers.map(p => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </section>

      {/* COMPLETE THE LOOK CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-rose-700 via-pink-700 to-rose-800">
        <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 50%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div>
            <p className="text-[11px] font-black tracking-[0.4em] text-rose-200 uppercase mb-3">Complete the look</p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight mb-3">
              Glow + Color in one routine.
            </h2>
            <p className="text-sm sm:text-base text-rose-100 max-w-xl mb-6">
              Pair our skincare actives with our makeup line for a healthy-skin finish that actually treats your skin while you wear it.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/skincare" className="inline-flex items-center gap-2 bg-white hover:bg-rose-50 text-rose-900 px-5 py-3 rounded-full font-black text-sm shadow-xl hover:-translate-y-0.5 transition-all">
                Shop skincare <ChevronRight size={15} />
              </Link>
              <Link to="/" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur ring-1 ring-white/40 text-white hover:bg-white/20 px-5 py-3 rounded-full font-black text-sm transition-all">
                <Sparkles size={15} /> Anti-aging range
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden ring-4 ring-white/30 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80" alt="Complete the look" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
