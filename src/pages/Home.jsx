import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import productService from '../services/productService';
import { formatCurrency } from '../utils/formatCurrency';
import { 
  ShoppingBasket, 
  Container, 
  Scissors, 
  Hammer, 
  Gem, 
  Palette, 
  Handshake, 
  Award, 
  Leaf, 
  Truck, 
  ArchiveX,
  Star,
  Heart
} from 'lucide-react';

/* ─── tiny hook: fires when element enters viewport ─── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─── animated counter ─── */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useInView();
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(t); }
      else setCount(start);
    }, 20);
    return () => clearInterval(t);
  }, [visible, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const CATEGORIES = [
  { label: 'Basketry',  Icon: ShoppingBasket, slug: 'basketry'  },
  { label: 'Pottery',   Icon: Container, slug: 'pottery'   },
  { label: 'Textiles',  Icon: Scissors, slug: 'textiles'  },
  { label: 'Woodwork',  Icon: Hammer, slug: 'woodwork'  },
  { label: 'Jewelry',   Icon: Gem, slug: 'jewelry'   },
  { label: 'Paintings', Icon: Palette, slug: 'paintings' },
];

const TESTIMONIALS = [
  { name: 'Priya M.',   role: 'Art Collector',   text: 'Every piece tells a story. The pottery I bought is breathtaking — museum quality, delivered with care.', stars: 5 },
  { name: 'Rahul K.',   role: 'Interior Designer',text: 'I source exclusively from Tribal Crafts for my clients. Authenticity and quality are unmatched.',      stars: 5 },
  { name: 'Sunita D.',  role: 'Gift Shopper',     text: 'Gifted a handwoven basket to my mother — she cried. That\'s the power of something truly handmade.',    stars: 5 },
];

export default function Home() {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [heroLoaded, setHeroLoaded] = useState(false);
  const toast  = useToast();
  const { addToCart } = useCart();

  const [featRef, featVisible]     = useInView();
  const [statsRef, statsVisible]   = useInView();
  const [catRef, catVisible]       = useInView();
  const [testRef, testVisible]     = useInView();

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch {
        setError('Could not load products.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const featured = products.slice(0, 6);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 overflow-x-hidden">

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-orange-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 overflow-hidden">
        
        {/* subtle pattern or shape (optional, flat color) */}
        <div className="absolute inset-0 opacity-10 dark:opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        {/* hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-20">
          <div
            className="mb-6 inline-block"
            style={{
              opacity: heroLoaded ? 1 : 0,
              transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-orange-600 dark:text-yellow-400 bg-orange-100/50 dark:bg-gray-800 px-4 py-1.5 rounded-full">
              Authentic · Handcrafted · Heritage
            </span>
          </div>

          <h1
            className="font-extrabold leading-tight mb-6 text-gray-900 dark:text-white"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
              opacity: heroLoaded ? 1 : 0,
              transform: heroLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
            }}
          >
            Where Every Craft<br />
            <span className="text-orange-600 dark:text-yellow-400">
              Tells a Story
            </span>
          </h1>

          <p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{
              opacity: heroLoaded ? 1 : 0,
              transform: heroLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s',
            }}
          >
            Discover authentic handcrafted treasures from tribal artisans across India.
            Every purchase preserves a living tradition.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{
              opacity: heroLoaded ? 1 : 0,
              transform: heroLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease 0.45s, transform 0.7s ease 0.45s',
            }}
          >
            <Link to="/products">
              <button className="bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-10 py-4 rounded-full shadow-sm transition-all duration-300 hover:scale-105">
                <span className="flex items-center justify-center gap-2">
                  Explore Products
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
            </Link>

            <Link to="/about">
              <button className="font-bold px-10 py-4 rounded-full border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 transition-all duration-300">
                Our Story
              </button>
            </Link>
          </div>
        </div>

      </section>

      {/* ═══════════════════════════════════════
          CATEGORIES
      ═══════════════════════════════════════ */}
      <section ref={catRef} className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-orange-500 dark:text-yellow-400">Browse by Type</span>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              to={`/products?category=${cat.slug}`}
              key={cat.slug}
              style={{
                opacity: catVisible ? 1 : 0,
                transform: catVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
              }}
            >
              <div className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-gray-700 flex items-center justify-center text-orange-600 dark:text-yellow-400 group-hover:scale-110 transition-transform duration-300">
                  <cat.Icon className="w-7 h-7" />
                </div>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 text-center">{cat.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED PRODUCTS
      ═══════════════════════════════════════ */}
      <section ref={featRef} className="bg-white dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-orange-500 dark:text-yellow-400">Handpicked for You</span>
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
                Featured Products
              </h2>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-sm font-semibold text-orange-500 dark:text-yellow-400 hover:gap-3 transition-all duration-200">
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {loading && (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 animate-pulse">
                  <div className="h-52 bg-gray-200 dark:bg-gray-700" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
                    <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && <p className="text-red-500 text-center py-10">{error}</p>}

          {!loading && !error && featured.length === 0 && (
            <div className="text-center py-20 text-gray-400 flex flex-col items-center">
              <ArchiveX className="w-16 h-16 mb-4 text-gray-300 dark:text-gray-600" strokeWidth={1.5} />
              <p className="text-xl font-semibold">No products yet</p>
            </div>
          )}

          {!loading && !error && featured.length > 0 && (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {featured.map((product, i) => (
                <div
                  key={product.id}
                  className="group bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 dark:border-gray-700 transition-all duration-400"
                  style={{
                    opacity: featVisible ? 1 : 0,
                    transform: featVisible ? 'translateY(0)' : 'translateY(40px)',
                    transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s, box-shadow 0.3s ease`,
                  }}
                >
                  {/* image */}
                  <div className="relative overflow-hidden h-56">
                    <img
                      src={product.image || '/images/products/basket2.avif'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                      onError={e => { e.target.src = '/images/products/basket2.avif'; }}
                    />
                    {/* hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <Link to={`/product/${product.id}`} className="text-white text-sm font-semibold underline underline-offset-2">
                        Quick View →
                      </Link>
                    </div>
                    {/* badge */}
                    <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                      Handmade
                    </div>
                  </div>

                  {/* info */}
                  <div className="p-5">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 truncate">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-extrabold text-orange-500 dark:text-yellow-400">
                        {formatCurrency(product.price)}
                      </span>
                      <div className="flex items-center gap-0.5 text-yellow-400">
                        {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Link to={`/product/${product.id}`} className="flex-1">
                        <button className="w-full py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-600 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-orange-400 dark:hover:border-yellow-400 hover:text-orange-500 dark:hover:text-yellow-400 transition-all duration-200">
                          View
                        </button>
                      </Link>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black text-sm font-bold transition-all duration-200"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {products.length > 6 && (
            <div className="text-center mt-12">
              <Link to="/products">
                <button className="px-8 py-3.5 rounded-full border-2 border-orange-400 dark:border-yellow-400 text-orange-500 dark:text-yellow-400 font-semibold hover:bg-orange-500 dark:hover:bg-yellow-400 hover:text-white dark:hover:text-black transition-all duration-300">
                  View All {products.length} Products →
                </button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHY US — FEATURE GRID
      ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-orange-500 dark:text-yellow-400">Why Choose Us</span>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
            Crafted with Purpose
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { Icon: Handshake, title: 'Direct from Artisans',  desc: 'Zero middlemen. Artisans earn fair wages and build sustainable livelihoods.' },
            { Icon: Award, title: 'Verified Authentic',    desc: 'Every product is verified by our cultural consultants for authenticity.' },
            { Icon: Leaf, title: 'Eco-Conscious',         desc: 'Natural materials, traditional methods — gentle on the planet.' },
            { Icon: Truck, title: 'Safe Delivery',         desc: 'Expert packaging ensures your fragile pieces arrive flawlessly.' },
          ].map((f, i) => (
            <div
              key={f.title}
              className="group relative p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              {/* decorative circle */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-orange-50 dark:bg-gray-700 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10 text-orange-500 dark:text-yellow-400 mb-4">
                <f.Icon className="w-10 h-10" strokeWidth={1.5} />
              </div>
              <h3 className="relative z-10 text-base font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="relative z-10 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ARTISAN SPOTLIGHT BANNER
      ═══════════════════════════════════════ */}
      <section className="mx-4 md:mx-8 rounded-3xl overflow-hidden bg-gray-900 dark:bg-gray-800 my-4">
        <div className="px-8 md:px-16 py-16 md:py-20 max-w-2xl text-left">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-yellow-400 border border-yellow-400/30 px-3 py-1 rounded-full">
            Artisan Spotlight
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 mb-4 leading-tight">
            Are you a tribal artisan?<br />
            <span className="text-yellow-400">Join our marketplace.</span>
          </h2>
          <p className="text-gray-300 text-base mb-8 leading-relaxed">
            Reach thousands of customers who value authentic craftsmanship. We handle shipping, payments, and promotion — you focus on creating.
          </p>
          <Link to="/register">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3.5 rounded-full shadow-sm hover:scale-105 transition-transform duration-200">
              Start Selling Today →
            </button>
          </Link>
        </div>
      </section>
      {/* ═══════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════ */}
      <section className="bg-orange-50 dark:bg-gray-800 py-20 text-center border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight flex flex-wrap justify-center items-center gap-3">
            Support Tribal Artists <Heart className="w-10 h-10 text-red-500 fill-current" />
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
            Every purchase helps preserve centuries of culture and craftsmanship. Be part of something meaningful.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <button className="bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-10 py-4 rounded-full transition-all hover:scale-105">
                Shop Now
              </button>
            </Link>
            <Link to="/about">
              <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-bold px-10 py-4 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-all">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* float keyframe injected via style tag */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50%       { transform: translateY(-8px) rotate(12deg); }
        }
      `}</style>
    </div>
  );
}