/**
 * Home.jsx — Landing page for Carcify with cinematic hero, auto-sliding car carousel,
 * trust strip, brand grid with real SVG logos, featured cars, dark CTA section,
 * showroom preview, and footer. All data fetched from the Carcify API on mount.
 */

import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import CarCard from '../components/cars/CarCard';
import ShowroomCard from '../components/showrooms/ShowroomCard';
import LoadingSpinner from '../components/shared/LoadingSpinner';

// Real SVG brand logos (inline, no external dependency)
const BrandLogo = ({ brand }) => {
  const logos = {
    BMW: (
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <circle cx="50" cy="50" r="48" fill="#fff" stroke="#1a1a1a" strokeWidth="2"/>
        <circle cx="50" cy="50" r="38" fill="#1a1a1a"/>
        <path d="M50 12 A38 38 0 0 1 88 50 L50 50 Z" fill="#fff"/>
        <path d="M50 88 A38 38 0 0 1 12 50 L50 50 Z" fill="#fff"/>
        <path d="M12 50 A38 38 0 0 1 50 12 L50 50 Z" fill="#0066CC"/>
        <path d="M88 50 A38 38 0 0 1 50 88 L50 50 Z" fill="#0066CC"/>
        <circle cx="50" cy="50" r="12" fill="#fff" stroke="#1a1a1a" strokeWidth="1.5"/>
      </svg>
    ),
    'Mercedes-Benz': (
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <circle cx="50" cy="50" r="48" fill="#fff" stroke="#e0e0e0" strokeWidth="2"/>
        <circle cx="50" cy="50" r="44" fill="#fff" stroke="#1a1a1a" strokeWidth="1"/>
        <line x1="50" y1="6" x2="50" y2="50" stroke="#1a1a1a" strokeWidth="3"/>
        <line x1="50" y1="50" x2="10" y2="75" stroke="#1a1a1a" strokeWidth="3"/>
        <line x1="50" y1="50" x2="90" y2="75" stroke="#1a1a1a" strokeWidth="3"/>
        <circle cx="50" cy="50" r="6" fill="#1a1a1a"/>
      </svg>
    ),
    Ferrari: (
      <svg viewBox="0 0 100 120" className="w-9 h-10">
        <rect x="5" y="5" width="90" height="110" rx="8" fill="#CC0000"/>
        <text x="50" y="65" textAnchor="middle" fill="#FFD700" fontSize="11" fontWeight="bold" fontFamily="serif">FERRARI</text>
        <polygon points="50,15 62,45 35,27 65,27 38,45" fill="#FFD700"/>
      </svg>
    ),
    Lamborghini: (
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <rect x="2" y="2" width="96" height="96" rx="4" fill="#1a1a1a"/>
        <polygon points="50,15 85,80 15,80" fill="#FFD700"/>
        <polygon points="50,30 72,72 28,72" fill="#1a1a1a"/>
        <text x="50" y="94" textAnchor="middle" fill="#FFD700" fontSize="8" fontWeight="bold" fontFamily="sans-serif">LAMBORGHINI</text>
      </svg>
    ),
    Porsche: (
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <circle cx="50" cy="50" r="48" fill="#fff" stroke="#e0e0e0" strokeWidth="2"/>
        <rect x="30" y="20" width="40" height="60" rx="2" fill="#CC0000"/>
        <rect x="38" y="28" width="8" height="8" fill="#FFD700"/>
        <rect x="54" y="28" width="8" height="8" fill="#FFD700"/>
        <rect x="38" y="44" width="8" height="8" fill="#FFD700"/>
        <rect x="54" y="44" width="8" height="8" fill="#FFD700"/>
        <text x="50" y="95" textAnchor="middle" fill="#1a1a1a" fontSize="9" fontWeight="bold" fontFamily="sans-serif">PORSCHE</text>
      </svg>
    ),
    Audi: (
      <svg viewBox="0 0 140 60" className="w-14 h-8">
        <circle cx="20" cy="30" r="18" fill="none" stroke="#1a1a1a" strokeWidth="5"/>
        <circle cx="47" cy="30" r="18" fill="none" stroke="#1a1a1a" strokeWidth="5"/>
        <circle cx="74" cy="30" r="18" fill="none" stroke="#1a1a1a" strokeWidth="5"/>
        <circle cx="101" cy="30" r="18" fill="none" stroke="#1a1a1a" strokeWidth="5"/>
      </svg>
    ),
    Bentley: (
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <circle cx="50" cy="50" r="48" fill="#1a1a1a"/>
        <text x="50" y="45" textAnchor="middle" fill="#C4A44A" fontSize="36" fontWeight="bold" fontFamily="serif">B</text>
        <path d="M30,55 Q50,70 70,55" stroke="#C4A44A" strokeWidth="2" fill="none"/>
        <text x="50" y="78" textAnchor="middle" fill="#C4A44A" fontSize="8" fontWeight="bold" fontFamily="serif" letterSpacing="2">BENTLEY</text>
      </svg>
    ),
    'Rolls-Royce': (
      <svg viewBox="0 0 100 100" className="w-10 h-10">
        <circle cx="50" cy="50" r="48" fill="#1a1a1a"/>
        <text x="50" y="42" textAnchor="middle" fill="#C4A44A" fontSize="11" fontWeight="bold" fontFamily="serif" letterSpacing="1">ROLLS</text>
        <line x1="20" y1="48" x2="80" y2="48" stroke="#C4A44A" strokeWidth="1"/>
        <text x="50" y="62" textAnchor="middle" fill="#C4A44A" fontSize="11" fontWeight="bold" fontFamily="serif" letterSpacing="1">ROYCE</text>
        <path d="M35,70 L50,80 L65,70" stroke="#C4A44A" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    McLaren: (
      <svg viewBox="0 0 100 60" className="w-12 h-8">
        <ellipse cx="50" cy="30" rx="48" ry="28" fill="#FF6600"/>
        <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="sans-serif" letterSpacing="1">McLAREN</text>
      </svg>
    ),
  };
  return logos[brand] || <span className="text-2xl font-bold text-primary">{brand[0]}</span>;
};

const BRANDS = ['BMW','Mercedes-Benz','Ferrari','Lamborghini','Porsche','Audi','Bentley','Rolls-Royce','McLaren'];

const HERO_SLIDES = [
  { img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1600&auto=format&fit=crop', brand: 'Ferrari', tagline: 'Born to Race' },
  { img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&auto=format&fit=crop', brand: 'Lamborghini', tagline: 'Unleash the Beast' },
  { img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&auto=format&fit=crop', brand: 'BMW', tagline: 'The Ultimate Machine' },
  { img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&auto=format&fit=crop', brand: 'Porsche', tagline: 'Precision Redefined' },
];

const TRUST = [
  { icon: '🏆', value: '45+', label: 'Premium Cars' },
  { icon: '🏢', value: '6', label: 'Showrooms' },
  { icon: '⚡', value: '9', label: 'Top Brands' },
  { icon: '🔧', value: '16', label: 'Custom Options' },
  { icon: '🚗', value: '24/7', label: 'Rental Service' },
  { icon: '⭐', value: '4.9', label: 'Average Rating' },
];

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [featured, setFeatured] = useState([]);
  const [showrooms, setShowrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slide, setSlide] = useState(0);
  const timerRef = useRef(null);

  // Auto-advance hero slides every 4 seconds
  useEffect(() => {
    timerRef.current = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 4000);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    Promise.all([api.get('/cars'), api.get('/showrooms')])
      .then(([carsRes, showroomsRes]) => {
        setFeatured(carsRes.data.slice(0, 6));
        setShowrooms(showroomsRes.data.slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const goToSlide = (i) => {
    clearInterval(timerRef.current);
    setSlide(i);
    timerRef.current = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 4000);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/cars?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="bg-car-gray">

      {/* ── HERO: full-screen cinematic slider ── */}
      <section className="relative h-[90vh] min-h-[560px] overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.img} alt={s.brand} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          </div>
        ))}

        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center z-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <span className="inline-block bg-white/10 border border-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm tracking-widest uppercase">
                {HERO_SLIDES[slide].brand} · Premium Collection
              </span>
              <h1 className="text-6xl sm:text-7xl font-black text-white leading-none mb-3 tracking-tight">
                {HERO_SLIDES[slide].tagline}
              </h1>
              <p className="text-white/70 text-lg mb-8 leading-relaxed max-w-lg">
                Discover the world's finest automobiles. Buy, rent, or customize your dream car with Carcify.
              </p>

              {/* Search */}
              <form onSubmit={handleSearch} className="flex max-w-md mb-8">
                <div className="relative flex-1">
                  <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search brand or model..."
                    className="w-full pl-12 pr-4 py-4 rounded-l-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
                  />
                </div>
                <button type="submit" className="bg-primary hover:bg-primary-light text-white font-bold px-6 rounded-r-xl transition-colors text-sm whitespace-nowrap">
                  Search
                </button>
              </form>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <Link to="/cars" className="bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-all shadow-lg text-sm">
                  Browse Cars
                </Link>
                <Link to="/rentals" className="border-2 border-white/60 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-all text-sm backdrop-blur-sm">
                  Rent a Car
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => goToSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-8 bg-white' : 'w-2 bg-white/40'}`}
            />
          ))}
        </div>

        {/* Slide arrows */}
        <button onClick={() => goToSlide((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button onClick={() => goToSlide((slide + 1) % HERO_SLIDES.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 text-center">
            {TRUST.map(({ icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span className="text-xl">{icon}</span>
                <p className="text-xl font-black text-white">{value}</p>
                <p className="text-blue-200 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED CARS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Our Collection</p>
            <h2 className="text-3xl font-black text-car-text">Featured Cars</h2>
            <p className="text-car-muted mt-1 text-sm">Hand-picked premium selections from our fleet of 45</p>
          </div>
          <Link to="/cars" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-light transition-colors">
            View All 45 Cars
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((car) => <CarCard key={car._id} car={car} />)}
          </div>
        )}
        <div className="text-center mt-8 sm:hidden">
          <Link to="/cars" className="btn-primary">View All Cars</Link>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <section className="bg-white border-y border-car-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Exclusive Marques</p>
            <h2 className="text-3xl font-black text-car-text">Browse by Brand</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {BRANDS.map((name) => (
              <Link key={name} to={`/cars?brand=${encodeURIComponent(name)}`}
                className="flex flex-col items-center gap-3 p-4 bg-car-gray rounded-2xl border border-car-border hover:border-primary hover:bg-accent hover:shadow-lg transition-all group">
                <div className="flex items-center justify-center h-10">
                  <BrandLogo brand={name} />
                </div>
                <span className="text-xs text-car-muted group-hover:text-primary text-center leading-tight font-semibold">{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CTA: RENTAL SECTION ── */}
      <section className="relative bg-primary-dark overflow-hidden py-20">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block bg-white/10 border border-white/20 text-white/80 text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-widest">New Feature</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4">
              Drive Today,<br /><span className="text-blue-300">Pay by the Day</span>
            </h2>
            <p className="text-white/60 text-base mb-8 max-w-lg leading-relaxed">
              Rent any car in our fleet — from a BMW M5 to a Lamborghini Huracán. Premium experience, flexible durations, instant confirmation.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link to="/cars" className="bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-all shadow-lg">
                Rent a Car
              </Link>
              <Link to="/showrooms" className="border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-all">
                View Showrooms
              </Link>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-sm">
            {[
              { icon: '🔑', title: 'Instant Booking', desc: 'Confirm in under 2 minutes' },
              { icon: '💳', title: 'Flexible Plans', desc: 'Daily, weekly, monthly rates' },
              { icon: '🛡️', title: 'Fully Insured', desc: 'Comprehensive coverage included' },
              { icon: '📍', title: '6 Locations', desc: 'Pickup from any showroom' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <span className="text-2xl block mb-2">{icon}</span>
                <p className="text-white font-bold text-sm">{title}</p>
                <p className="text-white/50 text-xs mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOWROOMS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Visit Us</p>
            <h2 className="text-3xl font-black text-car-text">Our Showrooms</h2>
            <p className="text-car-muted mt-1 text-sm">Find us at a premium showroom near you</p>
          </div>
          <Link to="/showrooms" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-light transition-colors">
            All Showrooms
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {showrooms.map((s) => <ShowroomCard key={s._id} showroom={s} />)}
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-10">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z"/>
                  </svg>
                </div>
                <span className="text-xl font-black">Carcify</span>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">The premium destination for buying, renting, and customizing the world's finest automobiles.</p>
            </div>
            {[
              { title: 'Explore', links: [{ label: 'Home', to: '/' }, { label: 'Browse Cars', to: '/cars' }, { label: 'Showrooms', to: '/showrooms' }] },
              { title: 'Services', links: [{ label: 'Rent a Car', to: '/cars' }, { label: 'Customization', to: '/my-requests' }, { label: 'My Rentals', to: '/my-rentals' }, { label: 'Favorites', to: '/favorites' }] },
              { title: 'Contact', links: [{ label: 'Mumbai: +91-22-1234-5678' }, { label: 'Delhi: +91-11-2345-6789' }, { label: 'info@carcify.com' }] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="font-bold text-sm mb-4 text-white uppercase tracking-wider">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map(({ label, to }) => (
                    <li key={label}>
                      {to ? (
                        <Link to={to} className="text-blue-200 text-sm hover:text-white transition-colors">{label}</Link>
                      ) : (
                        <span className="text-blue-200 text-sm">{label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="text-blue-300 text-xs">© 2024 Carcify. All rights reserved.</span>
            <span className="text-blue-300 text-xs">Premium Car Experience · India</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
