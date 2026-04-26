import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, Star, ShieldCheck, Truck, Award, ArrowRight, ChevronRight, BadgeCheck, Flame } from 'lucide-react';
import { ShopByConcern, ShopByCategory } from '../components/ConcernCategoryHub';
import { ProductCard } from './ConcernCategoryPage';

const API = process.env.REACT_APP_BACKEND_URL;

/**
 * SkincareHome — niche home for /skincare.
 * Showcases the broader, problem-based skincare range:
 *  - Hero with niche tagline
 *  - Bestsellers strip (skincare niche)
 *  - Shop by Concern (problem grid)
 *  - Shop by Category (skincare-only sub-categories)
 *  - Trust strip + Banner CTA
 */
export default function SkincareHome() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/api/products?niche=skincare`).then(r => {
      setProducts(r.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const bestsellers = useMemo(() => {
    return [...products].sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0)).slice(0, 5);
  }, [products]);

  return (
    <div className="bg-stone-50/40" data-testid="skincare-home">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50/50 to-teal-50">
        <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(20,184,166,0.18) 0%, transparent 55%), radial-gradient(circle at 15% 85%, rgba(34,197,94,0.15) 0%, transparent 50%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur ring-1 ring-cyan-200 px-3 py-1 rounded-full mb-4">
                <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full animate-pulse" />
                <span className="text-[10px] font-black tracking-[0.3em] text-cyan-900 uppercase">Skincare Niche</span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] text-cyan-950 tracking-tight mb-4">
                Skincare for every<br/>
                <span className="italic text-cyan-700">skin type &amp; concern.</span>
              </h1>
              <p className="text-base sm:text-lg text-cyan-900/80 max-w-xl leading-relaxed mb-6">
                From acne to dullness, dryness to dark spots — find your routine, backed by clinical actives and dermatologist-approved formulations.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/shop" className="bg-cyan-700 hover:bg-cyan-800 text-white px-6 py-3 rounded-full font-bold text-sm tracking-wide flex items-center gap-2 shadow-lg shadow-cyan-900/20 hover:-translate-y-0.5 transition-all" data-testid="skincare-shop-now">
                  Shop bestsellers <ArrowRight size={16} />
                </Link>
                <Link to="/skin-analysis" className="bg-white/80 backdrop-blur ring-1 ring-cyan-300 text-cyan-900 hover:bg-white px-6 py-3 rounded-full font-bold text-sm tracking-wide flex items-center gap-2 transition-all">
                  <Sparkles size={15} className="text-cyan-700" /> Skin Analysis
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 text-xs font-semibold text-cyan-900/80">
                <span className="flex items-center gap-1.5"><BadgeCheck size={14} className="text-cyan-700" /> Dermatologist tested</span>
                <span className="flex items-center gap-1.5"><Award size={14} className="text-cyan-700" /> 50,000+ happy skin</span>
                <span className="flex items-center gap-1.5"><Truck size={14} className="text-cyan-700" /> Free shipping</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[5/4] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/40">
                <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1400&q=80" alt="Skincare routine" className="w-full h-full object-cover" />
                <div className="absolute inset-x-3 bottom-3 flex gap-2">
                  <div className="bg-white/95 backdrop-blur rounded-xl px-3 py-2 flex items-center gap-2 shadow-md">
                    <span className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center"><Star className="fill-amber-400 text-amber-400" size={14} /></span>
                    <div>
                      <div className="text-sm font-black text-cyan-900 leading-none">4.8</div>
                      <div className="text-[10px] text-cyan-700/80 leading-none mt-0.5">2,340+ reviews</div>
                    </div>
                  </div>
                  <div className="bg-white/95 backdrop-blur rounded-xl px-3 py-2 flex items-center gap-2 shadow-md">
                    <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><ShieldCheck size={14} className="text-green-700" /></span>
                    <div>
                      <div className="text-[11px] font-black text-cyan-900 leading-none">Made for India</div>
                      <div className="text-[10px] text-cyan-700/80 leading-none mt-0.5">Tropical-tested</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.4em] text-cyan-700 uppercase mb-1.5 flex items-center gap-2">
              <Flame size={13} className="fill-cyan-700" /> Trending now
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight">
              Skincare <span className="italic text-cyan-700">Bestsellers</span>
            </h2>
            <p className="text-sm text-gray-500 mt-1">Loved by 50,000+ Indian customers</p>
          </div>
          <Link to="/shop" className="text-xs font-bold text-cyan-700 hover:underline hidden sm:flex items-center gap-1">
            View all <ArrowRight size={13} />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 animate-pulse">
            {[...Array(5)].map((_, i) => <div key={i} className="aspect-[3/5] bg-gradient-to-br from-stone-100 to-stone-200 rounded-3xl" />)}
          </div>
        ) : bestsellers.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-sm text-gray-500 ring-1 ring-cyan-100">No bestsellers yet — check back soon.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {bestsellers.map(p => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </section>

      {/* SHOP BY CONCERN */}
      <ShopByConcern />

      {/* SHOP BY CATEGORY (skincare only) */}
      <ShopByCategory />

      {/* CTA STRIP */}
      <section className="bg-gradient-to-r from-cyan-700 via-cyan-800 to-teal-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, white 0%, transparent 50%), radial-gradient(circle at 15% 85%, white 0%, transparent 50%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center">
          <p className="text-[11px] font-black tracking-[0.4em] text-cyan-200 uppercase mb-3">Build your routine</p>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight mb-3">
            Not sure where to start?
          </h2>
          <p className="text-sm sm:text-base text-cyan-100 max-w-xl mx-auto mb-6">
            Take the 2-minute Skin Analysis and we'll build a personalized routine for your concerns.
          </p>
          <Link to="/skin-analysis" className="inline-flex items-center gap-2 bg-white hover:bg-cyan-50 text-cyan-900 px-6 py-3 rounded-full font-black text-sm shadow-2xl hover:-translate-y-0.5 transition-all">
            <Sparkles size={16} className="text-cyan-700" /> Start free skin analysis <ChevronRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
