import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

/**
 * NicheSwitcher — Flipkart-style top 3-pill switcher rendered above the brand bar.
 * One pill = one niche destination home page.
 *   anti-aging  -> /          (flagship Celesta Glow brand line)
 *   skincare    -> /skincare  (broader concerns + categories)
 *   cosmetics   -> /cosmetics (lip / eye / face / brow makeup)
 */
export default function NicheSwitcher() {
  const [niches, setNiches] = useState([]);
  const location = useLocation();

  useEffect(() => {
    axios.get(`${API}/api/niches`).then(r => setNiches(r.data || [])).catch(() => {});
  }, []);

  if (!niches.length) return null;

  const isActive = (route) => {
    if (route === '/') return location.pathname === '/' || location.pathname === '/anti-aging';
    return location.pathname.startsWith(route);
  };

  return (
    <section
      className="bg-gradient-to-r from-stone-50 via-white to-stone-50 border-b border-stone-200/70 py-2.5 sm:py-3 sticky top-0 z-40 backdrop-blur-md bg-white/85"
      data-testid="niche-switcher"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {niches.map(n => {
            const active = isActive(n.route);
            return (
              <Link
                key={n.slug}
                to={n.route}
                data-testid={`niche-pill-${n.slug}`}
                className={`group relative flex items-center justify-center gap-2 px-2 sm:px-4 py-2.5 sm:py-3 rounded-2xl font-bold text-xs sm:text-sm tracking-tight transition-all overflow-hidden ${
                  active ? 'shadow-lg shadow-black/10 scale-[1.02]' : 'bg-white ring-1 ring-stone-200 hover:ring-stone-300 hover:-translate-y-0.5'
                }`}
                style={
                  active
                    ? { background: `linear-gradient(135deg, ${n.accent_from} 0%, ${n.accent_to} 100%)`, color: n.accent_text }
                    : { color: '#1f2937' }
                }
              >
                {/* glossy stripe on active */}
                {active && (
                  <span className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, transparent 60%)' }} />
                )}
                <span className="relative text-base sm:text-lg leading-none">{n.icon}</span>
                <div className="relative flex flex-col items-start leading-tight">
                  <span className="font-black text-[11px] sm:text-sm">{n.name.split(' &')[0]}</span>
                  <span className={`text-[9px] sm:text-[10px] font-medium hidden sm:block ${active ? '' : 'text-gray-400'}`} style={active ? { color: n.accent_text, opacity: 0.7 } : {}}>
                    {n.tagline}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
