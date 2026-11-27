import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgePercent, Flame, ShieldCheck, Store, Truck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductModal from '../components/ProductModal';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

const MARQUEE_CATEGORIES = [
  { id: 'kitchen-appliances', name: 'Kitchen and Home', image: '/categories/kitchen-appliances.png' },
  { id: 'electronics-gaming', name: 'Electronics & Gaming', image: '/categories/electronics-gaming.png' },
  { id: 'tools-hardware', name: 'Tools & Hardware', image: '/categories/tools-hardware.png' },
  { id: 'toys', name: 'Baby Kids & Toys', image: '/categories/toys.png' },
  { id: 'sports-outdoor', name: 'Sports & Outdoor', image: '/categories/sports-outdoor.png' },
  { id: 'car-accessories', name: 'Car Accessories', image: '/categories/car-accessories.png' },
  { id: 'lights-solar', name: 'Lights & Solar', image: '/categories/lights-solar.png' },
  { id: 'cellphones-tablets', name: 'Cellphones & Tablets', image: '/categories/cellphones-tablets.png' },
  { id: 'bathroom-accessories', name: 'Bathroom & Accessories', image: '/categories/bathroom.png' },
  { id: 'gardening', name: 'Gardening', image: '/categories/gardening.png' },
  { id: 'computers-peripherals', name: 'Computers & Peripherals', image: '/categories/computers-peripherals.png' },
  { id: 'cameras-and-accessories', name: 'Cameras & Accessories', image: '/categories/cameras-and-accessories.png' },
  { id: 'food', name: 'Food', image: '/categories/food.webp' },
];

function isOnSale(p: any): boolean {
  if (!p) return false;

  if (p.onSale === true || p.isOnSale === true || p.sale === true) return true;

  const salePrice =
    typeof p.salePrice === 'number'
      ? p.salePrice
      : typeof p.sale_price === 'number'
      ? p.sale_price
      : typeof p.discountPrice === 'number'
      ? p.discountPrice
      : typeof p.discount_price === 'number'
      ? p.discount_price
      : null;

  const compareAt =
    typeof p.compareAtPrice === 'number'
      ? p.compareAtPrice
      : typeof p.compare_at_price === 'number'
      ? p.compare_at_price
      : typeof p.originalPrice === 'number'
      ? p.originalPrice
      : typeof p.original_price === 'number'
      ? p.original_price
      : null;

  if (typeof salePrice === 'number' && typeof compareAt === 'number') {
    return salePrice < compareAt;
  }

  if (typeof salePrice === 'number') return true;

  if (typeof p.discountPercent === 'number' && p.discountPercent > 0) return true;
  if (typeof p.discount_percent === 'number' && p.discount_percent > 0) return true;

  return false;
}

function getProductImage(p: any): string | null {
  if (!p) return null;

  const direct =
    p.image ||
    p.imageUrl ||
    p.image_url ||
    p.thumbnail ||
    p.thumbnailUrl ||
    p.thumbnail_url ||
    null;

  if (direct) return String(direct);

  if (Array.isArray(p.images) && p.images.length > 0) return String(p.images[0]);
  if (Array.isArray(p.imageUrls) && p.imageUrls.length > 0) return String(p.imageUrls[0]);

  return null;
}

function getPrices(p: any): { price: number; original?: number } {
  const basePrice = typeof p.price === 'number' ? p.price : 0;

  const salePrice =
    typeof p.salePrice === 'number'
      ? p.salePrice
      : typeof p.sale_price === 'number'
      ? p.sale_price
      : typeof p.discountPrice === 'number'
      ? p.discountPrice
      : typeof p.discount_price === 'number'
      ? p.discount_price
      : null;

  const compareAt =
    typeof p.compareAtPrice === 'number'
      ? p.compareAtPrice
      : typeof p.compare_at_price === 'number'
      ? p.compare_at_price
      : typeof p.originalPrice === 'number'
      ? p.originalPrice
      : typeof p.original_price === 'number'
      ? p.original_price
      : null;

  if (typeof salePrice === 'number' && typeof compareAt === 'number') {
    return { price: salePrice, original: compareAt };
  }

  if (typeof salePrice === 'number') {
    const original = basePrice > salePrice ? basePrice : undefined;
    return { price: salePrice, original };
  }

  return { price: basePrice };
}

function getShortCategory(p: any): string {
  return (
    p?.categoryName ||
    p?.category_label ||
    p?.categoryLabel ||
    p?.category ||
    'Featured product'
  );
}

function clampText(text: string, max = 120): string {
  if (!text) return '';
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}...`;
}

export default function HomePage() {
  const { products } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [screenWidth, setScreenWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = screenWidth <= 768;
  const isTablet = screenWidth > 768 && screenWidth <= 1024;

  const saleItems = useMemo(() => {
    const sale = products.filter((p: any) => isOnSale(p));
    return sale.length > 0 ? sale : products.filter((p: any) => p.featured);
  }, [products]);

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slideIndex >= saleItems.length) setSlideIndex(0);
  }, [saleItems.length, slideIndex]);

  useEffect(() => {
    if (paused) return;
    if (saleItems.length <= 1) return;

    const t = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % saleItems.length);
    }, 4500);

    return () => window.clearInterval(t);
  }, [paused, saleItems.length]);

  const goPrev = () => {
    if (saleItems.length === 0) return;
    setSlideIndex((i) => (i - 1 + saleItems.length) % saleItems.length);
  };

  const goNext = () => {
    if (saleItems.length === 0) return;
    setSlideIndex((i) => (i + 1) % saleItems.length);
  };

  const heroProducts = useMemo(() => {
    const items: any[] = [];
    for (let k = 0; k < Math.min(3, saleItems.length); k++) {
      items.push(saleItems[(slideIndex + k) % saleItems.length]);
    }
    return items;
  }, [saleItems, slideIndex]);

  const heroMain = heroProducts[0];
  const heroSide = heroProducts.slice(1);

  const marqueeOuterRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const marqueeShiftPxRef = useRef(0);
  const marqueeXRef = useRef(0);
  const lastTRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const measureMarquee = () => {
    const track = marqueeTrackRef.current;
    if (!track) return;

    const firstGroup = track.querySelector('.catMarqueeGroup') as HTMLElement | null;
    if (!firstGroup) return;

    marqueeShiftPxRef.current = firstGroup.scrollWidth;
    if (marqueeShiftPxRef.current > 0) {
      marqueeXRef.current = marqueeXRef.current % marqueeShiftPxRef.current;
    }
  };

  useEffect(() => {
    measureMarquee();
    const r1 = requestAnimationFrame(() => {
      measureMarquee();
      requestAnimationFrame(measureMarquee);
    });

    const onResize = () => measureMarquee();
    window.addEventListener('resize', onResize);

    let ro: ResizeObserver | null = null;
    const track = marqueeTrackRef.current;
    const firstGroup = track?.querySelector('.catMarqueeGroup') as HTMLElement | null;
    if (firstGroup && 'ResizeObserver' in window) {
      ro = new ResizeObserver(() => measureMarquee());
      ro.observe(firstGroup);
    }

    return () => {
      cancelAnimationFrame(r1);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const speedPxPerSec = 70;

    const tick = (t: number) => {
      const track = marqueeTrackRef.current;
      const loop = marqueeShiftPxRef.current;

      if (!track || loop <= 0) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (lastTRef.current == null) lastTRef.current = t;
      const dt = (t - lastTRef.current) / 1000;
      lastTRef.current = t;

      if (!marqueePaused) {
        marqueeXRef.current += speedPxPerSec * dt;
        if (marqueeXRef.current >= loop) marqueeXRef.current = marqueeXRef.current % loop;
        track.style.transform = `translateX(${-marqueeXRef.current}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTRef.current = null;
    };
  }, [marqueePaused]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#f8fafc',
        fontFamily: 'Barlow, sans-serif',
      }}
    >
      <Header />

      <section
        style={{
          background: '#0c1547',
          position: 'relative',
          overflow: 'hidden',
          minHeight: isMobile ? 'auto' : 600,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Warehouse photo */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: "url('/categories/warehouse-bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.35,
          }}
        />
        {/* Navy wash: solid behind the text, lighter on the right */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isMobile
              ? 'linear-gradient(180deg, rgba(12,21,71,0.92) 0%, rgba(17,29,94,0.88) 100%)'
              : 'linear-gradient(100deg, rgba(12,21,71,0.97) 0%, rgba(17,29,94,0.90) 45%, rgba(26,46,122,0.70) 100%)',
          }}
        />
        {/* Soft orange glow */}
        <div
          style={{
            position: 'absolute',
            width: 620,
            height: 620,
            right: -180,
            top: -220,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(249,115,22,0.28) 0%, rgba(249,115,22,0) 65%)',
            pointerEvents: 'none',
          }}
        />
        {/* Orange accent bar along the bottom */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            background: 'linear-gradient(90deg, #f97316 0%, #fb923c 50%, rgba(249,115,22,0) 100%)',
          }}
        />

        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: isMobile ? '36px 16px 40px' : isTablet ? '56px 20px' : '72px 24px',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1.05fr',
            gap: isMobile ? 24 : 40,
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 999,
                padding: isMobile ? '6px 12px' : '7px 14px',
                marginBottom: 22,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  background: '#22c55e',
                  borderRadius: '50%',
                  boxShadow: '0 0 0 4px rgba(34,197,94,0.22)',
                }}
              />
              <span
                style={{
                  color: '#e2e8f0',
                  fontSize: isMobile ? 11 : 12,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                }}
              >
                Wholesale stock available now
              </span>
            </div>

            <h1
              style={{
                color: 'white',
                fontFamily: 'Barlow Condensed, Barlow, sans-serif',
                fontWeight: 900,
                fontSize: isMobile ? 40 : isTablet ? 50 : 62,
                lineHeight: 1.02,
                letterSpacing: -0.5,
                margin: '0 0 18px',
                maxWidth: isMobile ? '100%' : 580,
              }}
            >
              Simple wholesale ordering for{' '}
              <span style={{ color: '#f97316' }}>everyday essentials.</span>
            </h1>

            <p
              style={{
                color: '#cbd5e1',
                fontSize: isMobile ? 15 : 17,
                lineHeight: 1.65,
                margin: '0 0 30px',
                maxWidth: 520,
              }}
            >
              Hardware, home, electronics, food and more at wholesale prices. Browse categories,
              add to cart, choose courier or collection and pay securely.
            </p>

            <div
              style={{
                display: 'flex',
                gap: 12,
                flexWrap: 'wrap',
                flexDirection: isMobile ? 'column' : 'row',
                alignItems: isMobile ? 'stretch' : 'center',
              }}
            >
              <Link
                to="/shop"
                style={{
                  background: '#f97316',
                  color: 'white',
                  textDecoration: 'none',
                  padding: isMobile ? '15px 20px' : '15px 30px',
                  borderRadius: 12,
                  fontWeight: 800,
                  fontSize: 17,
                  letterSpacing: 0.3,
                  fontFamily: 'Barlow Condensed, sans-serif',
                  boxShadow: '0 16px 32px rgba(249,115,22,0.35)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  width: isMobile ? '100%' : 'auto',
                  boxSizing: 'border-box',
                }}
              >
                Start shopping
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                style={{
                  background: 'transparent',
                  color: 'white',
                  padding: isMobile ? '15px 20px' : '15px 30px',
                  borderRadius: 12,
                  border: '1.5px solid rgba(255,255,255,0.35)',
                  textDecoration: 'none',
                  fontWeight: 800,
                  fontSize: 17,
                  letterSpacing: 0.3,
                  fontFamily: 'Barlow Condensed, sans-serif',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  width: isMobile ? '100%' : 'auto',
                  boxSizing: 'border-box',
                }}
              >
                <Store size={18} />
                Become a reseller
              </Link>
            </div>

            {/* Trust strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(3, auto)',
                justifyContent: 'start',
                gap: isMobile ? '14px 12px' : '0 28px',
                marginTop: isMobile ? 28 : 40,
                paddingTop: isMobile ? 22 : 26,
                borderTop: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {[
                { Icon: BadgePercent, title: 'Bulk pricing', sub: 'Save when you buy more' },
                { Icon: Truck, title: 'Courier or collect', sub: 'From Vereeniging' },
                { Icon: ShieldCheck, title: 'Secure checkout', sub: 'Safe online payment' },
              ].map(({ Icon, title, sub }) => (
                <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      flex: '0 0 38px',
                      borderRadius: 10,
                      background: 'rgba(249,115,22,0.14)',
                      border: '1px solid rgba(249,115,22,0.35)',
                      color: '#fb923c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: 'white', fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>{title}</div>
                    <div style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.3 }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={{
              borderRadius: isMobile ? 18 : 24,
              padding: isMobile ? 12 : 18,
              background: 'rgba(255,255,255,0.93)',
              border: '1px solid rgba(226,232,240,0.95)',
              boxShadow: '0 26px 70px rgba(0,0,0,0.42)',
              backdropFilter: 'blur(10px)',
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: isMobile ? 'flex-start' : 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 14,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: '#fff7ed',
                    color: '#ea580c',
                  }}
                >
                  <Flame size={16} />
                </span>
                <h3 style={{ margin: 0, fontWeight: 900, color: '#0f172a', letterSpacing: -0.2 }}>
                  Featured deals
                </h3>
                {saleItems.length > 0 && (
                  <span style={{ fontSize: 12, color: '#64748b', fontWeight: 800 }}>
                    {`${slideIndex + 1} / ${saleItems.length}`}
                  </span>
                )}
              </div>

              {saleItems.length > 1 && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={goPrev}
                    aria-label="Previous"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      border: '1px solid #e2e8f0',
                      background: 'white',
                      cursor: 'pointer',
                      fontWeight: 900,
                      color: '#0f172a',
                      boxShadow: '0 10px 18px rgba(15,23,42,0.10)',
                    }}
                  >
                    ‹
                  </button>
                  <button
                    onClick={goNext}
                    aria-label="Next"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      border: '1px solid #e2e8f0',
                      background: 'white',
                      cursor: 'pointer',
                      fontWeight: 900,
                      color: '#0f172a',
                      boxShadow: '0 10px 18px rgba(15,23,42,0.10)',
                    }}
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            {heroMain ? (
              <>
                {(() => {
                  const img = getProductImage(heroMain);
                  const { price, original } = getPrices(heroMain);
                  const hasSave = typeof original === 'number' && original > price;
                  const savePct = hasSave ? Math.round(((original - price) / original) * 100) : 0;

                  return (
                    <div
                      onClick={() => setSelectedProduct(heroMain)}
                      role="button"
                      title="View product"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : '170px 1fr',
                        gap: 16,
                        padding: isMobile ? 12 : 16,
                        borderRadius: 20,
                        border: '1px solid #e2e8f0',
                        background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
                        cursor: 'pointer',
                        boxShadow: '0 16px 32px rgba(15,23,42,0.08)',
                        marginBottom: 14,
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          maxWidth: isMobile ? '100%' : 170,
                          margin: isMobile ? '0 auto' : '0',
                          aspectRatio: '1 / 1',
                          borderRadius: 18,
                          overflow: 'hidden',
                          border: '1px solid #e2e8f0',
                          background: 'linear-gradient(135deg, #ffffff, #f8fafc)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: 14,
                          boxSizing: 'border-box',
                        }}
                      >
                        {img ? (
                          <img
                            src={img}
                            alt={heroMain.name}
                            loading="lazy"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              display: 'block',
                            }}
                          />
                        ) : (
                          <span style={{ fontSize: 12, fontWeight: 900, color: '#64748b' }}>No image</span>
                        )}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          minWidth: 0,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 8,
                              marginBottom: 10,
                              flexWrap: 'wrap',
                            }}
                          >
                            <span
                              style={{
                                fontSize: 11,
                                fontWeight: 900,
                                color: '#1d4ed8',
                                background: '#dbeafe',
                                padding: '5px 9px',
                                borderRadius: 999,
                              }}
                            >
                              {String(getShortCategory(heroMain))}
                            </span>

                            {hasSave && (
                              <span
                                style={{
                                  fontSize: 11,
                                  fontWeight: 900,
                                  color: '#166534',
                                  background: 'rgba(34,197,94,0.14)',
                                  border: '1px solid rgba(34,197,94,0.30)',
                                  padding: '5px 9px',
                                  borderRadius: 999,
                                }}
                              >
                                SAVE {savePct}%
                              </span>
                            )}
                          </div>

                          <div
                            style={{
                              fontWeight: 900,
                              fontSize: isMobile ? 18 : 20,
                              lineHeight: 1.15,
                              color: '#0f172a',
                              marginBottom: 10,
                            }}
                          >
                            {heroMain.name}
                          </div>

                          <p
                            style={{
                              margin: 0,
                              fontSize: 13,
                              lineHeight: 1.6,
                              color: '#475569',
                            }}
                          >
                            {clampText(
                              heroMain.description ||
                                'Bulk-friendly pricing on everyday products your customers actually want.',
                              isMobile ? 95 : 130
                            )}
                          </p>
                        </div>

                        <div
                          style={{
                            marginTop: 16,
                            display: 'flex',
                            alignItems: isMobile ? 'stretch' : 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                            flexWrap: 'wrap',
                            flexDirection: isMobile ? 'column' : 'row',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                            <div
                              style={{
                                fontSize: isMobile ? 24 : 28,
                                lineHeight: 1,
                                fontWeight: 900,
                                color: '#0f172a',
                              }}
                            >
                              R{price.toFixed(2)}
                            </div>

                            {typeof original === 'number' && (
                              <div
                                style={{
                                  fontSize: 15,
                                  fontWeight: 800,
                                  color: '#94a3b8',
                                  textDecoration: 'line-through',
                                }}
                              >
                                R{original.toFixed(2)}
                              </div>
                            )}
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProduct(heroMain);
                            }}
                            style={{
                              background: '#f97316',
                              color: 'white',
                              border: 'none',
                              borderRadius: 12,
                              padding: '12px 16px',
                              fontWeight: 900,
                              fontSize: 13,
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              boxShadow: '0 14px 28px rgba(249,115,22,0.22)',
                              width: isMobile ? '100%' : 'auto',
                            }}
                          >
                            View product
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {heroSide.length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
                    {heroSide.map((p, idx) => {
                      const img = getProductImage(p);
                      const { price, original } = getPrices(p);
                      const hasSave = typeof original === 'number' && original > price;
                      const savePct = hasSave ? Math.round(((original - price) / original) * 100) : 0;

                      return (
                        <div
                          key={`${p.id ?? p.name}-${idx}`}
                          onClick={() => setSelectedProduct(p)}
                          role="button"
                          title="View product"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: isMobile ? '56px 1fr' : '64px 1fr auto',
                            gap: 12,
                            alignItems: 'center',
                            padding: 12,
                            borderRadius: 14,
                            border: '1px solid #e2e8f0',
                            background: 'white',
                            cursor: 'pointer',
                            boxShadow: '0 10px 18px rgba(15,23,42,0.05)',
                          }}
                        >
                          <div
                            style={{
                              width: isMobile ? 56 : 64,
                              height: isMobile ? 56 : 64,
                              borderRadius: 12,
                              border: '1px solid #e2e8f0',
                              overflow: 'hidden',
                              background: 'linear-gradient(135deg, #f8fafc, #eef2ff)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {img ? (
                              <img
                                src={img}
                                alt={p.name}
                                loading="lazy"
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  display: 'block',
                                }}
                              />
                            ) : (
                              <span style={{ fontSize: 11, fontWeight: 900, color: '#64748b' }}>No img</span>
                            )}
                          </div>

                          <div style={{ minWidth: 0 }}>
                            <div
                              style={{
                                fontWeight: 900,
                                fontSize: 13,
                                color: '#0f172a',
                                lineHeight: 1.25,
                                marginBottom: 6,
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                              }}
                            >
                              {p.name}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              <div style={{ fontSize: 13, fontWeight: 900, color: '#0f172a' }}>
                                R{price.toFixed(2)}
                              </div>

                              {typeof original === 'number' && (
                                <div
                                  style={{
                                    fontSize: 12,
                                    fontWeight: 800,
                                    color: '#94a3b8',
                                    textDecoration: 'line-through',
                                  }}
                                >
                                  R{original.toFixed(2)}
                                </div>
                              )}

                              {hasSave && (
                                <div
                                  style={{
                                    fontSize: 10,
                                    fontWeight: 900,
                                    color: '#166534',
                                    background: 'rgba(34,197,94,0.14)',
                                    border: '1px solid rgba(34,197,94,0.30)',
                                    padding: '3px 7px',
                                    borderRadius: 999,
                                  }}
                                >
                                  SAVE {savePct}%
                                </div>
                              )}
                            </div>
                          </div>

                          {!isMobile && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProduct(p);
                              }}
                              style={{
                                background: '#fff7ed',
                                color: '#ea580c',
                                border: '1px solid #fdba74',
                                borderRadius: 10,
                                padding: '10px 12px',
                                fontWeight: 900,
                                fontSize: 12,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              View
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {saleItems.length > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                    {saleItems.slice(0, 10).map((_, i) => (
                      <button
                        key={i}
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => setSlideIndex(i)}
                        style={{
                          width: i === slideIndex ? 18 : 8,
                          height: 8,
                          borderRadius: 999,
                          border: 'none',
                          cursor: 'pointer',
                          background: i === slideIndex ? '#1a2e7a' : '#cbd5e1',
                          transition: 'all 160ms ease',
                        }}
                      />
                    ))}
                    {saleItems.length > 10 && (
                      <span
                        style={{
                          fontSize: 11,
                          color: '#64748b',
                          fontWeight: 900,
                          marginLeft: 6,
                        }}
                      >
                        +{saleItems.length - 10}
                      </span>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div
                style={{
                  padding: isMobile ? '24px 16px' : '32px 24px',
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #f8fafc 0%, #fff7ed 100%)',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontWeight: 900, fontSize: 18, color: '#0f172a', marginBottom: 6 }}>
                  New deals landing soon
                </div>
                <div style={{ color: '#64748b', fontSize: 14, marginBottom: 18 }}>
                  In the meantime, browse our full range by category.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                  {MARQUEE_CATEGORIES.slice(0, 6).map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 999,
                        background: 'white',
                        border: '1px solid #e2e8f0',
                        color: '#1a2e7a',
                        fontSize: 13,
                        fontWeight: 700,
                        textDecoration: 'none',
                      }}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/shop"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    marginTop: 18,
                    color: '#ea580c',
                    fontWeight: 800,
                    fontSize: 14,
                    textDecoration: 'none',
                  }}
                >
                  View all products <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ width: '100%', margin: '40px 0 0', padding: 0 }}>
        <div
          ref={marqueeOuterRef}
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
          style={{
            width: '100%',
            background: 'white',
            borderTop: '1px solid #e2e8f0',
            borderBottom: '1px solid #e2e8f0',
            overflow: 'hidden',
            padding: isMobile ? '14px 12px' : '16px 24px',
          }}
        >
          <div
            ref={marqueeTrackRef}
            style={{
              display: 'flex',
              width: 'max-content',
              willChange: 'transform',
              transform: 'translateX(0px)',
            }}
          >
            <div className="catMarqueeGroup" style={{ display: 'flex', gap: isMobile ? 12 : 18, paddingRight: isMobile ? 12 : 18 }}>
              {MARQUEE_CATEGORIES.map((cat) => (
                <Link
                  key={`g1-${cat.id}`}
                  to={`/shop?category=${cat.id}`}
                  style={{ flex: '0 0 auto', textDecoration: 'none', color: 'inherit' }}
                >
                  <div
                    style={{
                      width: isMobile ? 160 : 220,
                      borderRadius: 16,
                      border: '1px solid #e2e8f0',
                      overflow: 'hidden',
                      background: '#ffffff',
                      boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        backgroundImage: `url(${cat.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div style={{ padding: isMobile ? '10px 10px 12px' : '14px 14px 16px' }}>
                      <div style={{ fontWeight: 900, fontSize: isMobile ? 12 : 14 }}>{cat.name}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="catMarqueeGroup" style={{ display: 'flex', gap: isMobile ? 12 : 18, paddingRight: isMobile ? 12 : 18 }}>
              {MARQUEE_CATEGORIES.map((cat) => (
                <Link
                  key={`g2-${cat.id}`}
                  to={`/shop?category=${cat.id}`}
                  style={{ flex: '0 0 auto', textDecoration: 'none', color: 'inherit' }}
                >
                  <div
                    style={{
                      width: isMobile ? 160 : 220,
                      borderRadius: 16,
                      border: '1px solid #e2e8f0',
                      overflow: 'hidden',
                      background: '#ffffff',
                      boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        backgroundImage: `url(${cat.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div style={{ padding: isMobile ? '10px 10px 12px' : '14px 14px 16px' }}>
                      <div style={{ fontWeight: 900, fontSize: isMobile ? 12 : 14 }}>{cat.name}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}