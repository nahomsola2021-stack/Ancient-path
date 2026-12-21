import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../config/firebase';
import { TourPackage } from '../types';
import { SEO } from '../components/SEO';

// Brand: forest #15422C, terracotta #B24A22, gold #D97706, off-white #FBF9F4

interface HomePageProps {
  onPlanWithTour: (tour: TourPackage) => void;
  savedTourIds: string[];
  onToggleSaveTour: (tourId: string) => void;
  onSelectTourModal: (tour: TourPackage) => void;
  onOpenBooking: () => void;
}

const CDN = 'https://res.cloudinary.com/dw1ohipim/image/upload/f_auto,q_auto,w_1600/';

const values = [
  ['Welcome', 'Every journey begins with a genuine welcome and the feeling that you belong.'],
  ['Connection', 'We create opportunities to meet people, share stories and understand local life.'],
  ['Discovery', 'We look beyond familiar routes to reveal the character, diversity and depth of Ethiopia.'],
  ['Hospitality', 'We carry forward a living tradition of generosity, care and thoughtful service.'],
];

// Swap in your own coffee, Lalibela and gelada photos here
const launchCards = [
  { title: 'The Art of Hospitality', caption: 'The Art of Ethiopian Hospitality • Traditional Coffee Experience', image: 'v1789937754/ctzbwpnlytehkv6zznb5.jpg' },
  { title: 'Ancient Heritage', caption: 'Ancient Wonders • Discover Lalibela', image: 'v1789847792/nf8qzfajx1mucoyykiip.jpg' },
  { title: 'Wildlife & Wilderness', caption: 'Untamed Beauty • Simien Mountains Wildlife Safari', image: 'v1789937912/irewwcnxjwy2utnuxqqi.avif' },
];

const heroSlides = [
  {
    image: 'https://res.cloudinary.com/dw1ohipim/image/upload/f_auto,q_auto,w_2000/v1789938018/mhnlbosuyl5sfwq5r8jb.jpg',
    alt: 'Ethiopian highland landscape',
  },
  {
    image: 'https://res.cloudinary.com/dw1ohipim/image/upload/f_auto,q_auto,w_2000/v1787132831/bkck551eiil1tnfsdvkn.webp',
    alt: 'Historic rock-hewn churches in Lalibela',
  },
  {
    image: 'https://res.cloudinary.com/dw1ohipim/image/upload/f_auto,q_auto,w_2000/v1784044758/hu0fmtskwk5bkljeuvck.jpg',
    alt: 'The dramatic Simien Mountains',
  },
  {
    image: 'https://res.cloudinary.com/dw1ohipim/image/upload/f_auto,q_auto,w_2000/v1785762596/at38awk2jml8g4legvyy.webp',
    alt: 'Cultural landscapes of the Omo Valley',
  },
];

const wrap = 'max-w-[1280px] mx-auto px-5 md:px-10';
const h2 = 'text-4xl md:text-6xl leading-[1.1] tracking-tight';
const btn = 'inline-flex justify-center items-center min-h-[52px] px-8 rounded-full font-semibold transition-colors';

const Lockup = ({ className = '' }) => (
  <div className={`text-center ${className}`}>
    <img
      src="/gora-logo.png"
      alt="GORA Ethiopia Travel & Experiences"
      className="w-full h-auto object-contain"
      loading="eager"
    />
  </div>
);

// Framed launch-post card: green mat, gold keyline, logo tab, caption
const Frame = ({ src, children }: { src?: string; children: React.ReactNode }) => (
  <div className="h-full bg-[#15422C] p-3 md:p-4 text-white text-center">
    <div className="relative border border-[#D97706]/70 p-2">
      <div className="aspect-square overflow-hidden bg-[#0F3320]">
        {src && <img src={src} alt="" loading="lazy" className="w-full h-full object-cover motion-safe:transition-transform duration-700 group-hover:scale-105" />}
      </div>
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 rounded-b-xl bg-[#15422C] px-3 pb-2">
        <img src="/gora-logo.png" alt="GORA Ethiopia" className="w-full h-auto object-contain" loading="lazy" />
      </div>
    </div>
    <div className="pt-4 pb-1">{children}</div>
  </div>
);

// Live Firestore list, newest first. null = still loading
function useLatest(name: string, count: number) {
  const [items, setItems] = useState<any[] | null>(null);
  useEffect(
    () =>
      onSnapshot(
        query(collection(db, name), orderBy('createdAt', 'desc'), limit(count)),
        (snap) => setItems(snap.docs.map((d) => ({ ...d.data(), id: d.id }))),
        () => setItems([])
      ),
    [name, count]
  );
  return items;
}

const Placeholder = ({ items, empty }: { items: any[] | null; empty: string }) =>
  items?.length ? null : (
    <p role="status" className="py-12 text-lg opacity-70">{items ? empty : 'Loading…'}</p>
  );

export const HomePage: React.FC<HomePageProps> = ({ onOpenBooking }) => {
  const tours = useLatest('tours', 4);
  const destinations = useLatest('destinations', 5);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousHeroSlide = () => {
    setActiveHeroSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  };

  const showNextHeroSlide = () => {
    setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
  };

  return (
    <div className="gora bg-[#FBF9F4] text-[#1C2B22] overflow-hidden">
      <SEO
        title="GORA Ethiopia | Travel & Experiences"
        description="Discover Ethiopia through its people, places and traditions with GORA Travel & Experiences."
        keywords="GORA Ethiopia, Ethiopia travel, Ethiopian tours, cultural journeys, wildlife safaris"
      />

      {/* Hero: cover banner */}
      <section className="relative min-h-[max(100svh,960px)] lg:min-h-[max(115svh,900px)] flex items-center -mt-16 lg:-mt-24 bg-[#15422C] [perspective:1600px]">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
              index === activeHeroSlide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[#0C2418]/60" />
        <div aria-hidden="true" className="door door-left" />
        <div aria-hidden="true" className="door door-right" />
        <div className={`${wrap} relative z-10 w-full pt-44 lg:pt-52 pb-24 text-[#FBF9F4] grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-0 items-center`}>
          <Lockup className="w-64 lg:w-80 mx-auto" />
          <div className="text-center lg:text-left lg:border-l lg:border-white/40 lg:pl-14">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl leading-[1.12]">Welcome Inside.<br />Explore Beyond.</h1>
            <p className="mt-6 text-lg">Tailored Expeditions • Cultural Journeys • Wildlife Safaris</p>
            <p className="mt-2 font-semibold">goraethiopia.com</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button onClick={onOpenBooking} className={`${btn} bg-[#B24A22] hover:bg-[#933B19]`}>Plan your journey</button>
              <Link to="/tours" className={`${btn} border border-white/70 hover:bg-white hover:text-[#15422C]`}>See our journeys</Link>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={showPreviousHeroSlide}
          aria-label="Show previous hero image"
          className="absolute z-20 left-4 md:left-8 bottom-8 w-11 h-11 rounded-full border border-white/60 bg-[#0C2418]/35 text-white text-xl backdrop-blur-sm hover:bg-white hover:text-[#15422C] transition-colors"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={showNextHeroSlide}
          aria-label="Show next hero image"
          className="absolute z-20 right-4 md:right-8 bottom-8 w-11 h-11 rounded-full border border-white/60 bg-[#0C2418]/35 text-white text-xl backdrop-blur-sm hover:bg-white hover:text-[#15422C] transition-colors"
        >
          ›
        </button>
        <div className="absolute z-20 bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2" role="tablist" aria-label="Choose hero image">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-label={`Show hero image ${index + 1}`}
              aria-selected={index === activeHeroSlide}
              onClick={() => setActiveHeroSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeHeroSlide ? 'w-8 bg-[#D97706]' : 'w-3 bg-white/55 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Now Open: story design */}
      <section className="bg-[#15422C] text-[#FBF9F4] py-24 text-center">
        <div className={`${wrap} grid lg:grid-cols-2 gap-14 items-center`}>
          <div>
            <svg viewBox="0 0 120 34" className="w-32 mx-auto" stroke="#B24A22" strokeWidth="3" aria-hidden="true"><path d="M60 26V4M40 28L28 12M80 28L92 12M26 32L8 24M94 32L112 24" /></svg>
            <h2 className="mt-3 text-5xl md:text-7xl uppercase">Now Open</h2>
            <svg viewBox="0 0 300 14" className="w-72 mx-auto" fill="none" stroke="#B24A22" strokeWidth="5" aria-hidden="true"><path d="M5 11Q150 0 295 7" /></svg>
            <h3 className="mt-10 text-2xl md:text-3xl">Open the Door to Authentic<br />Ethiopian Journeys</h3>
            <p className="mt-4">Cultural Tours • Wildlife Safaris • Heritage Expeditions</p>
            <div className="mt-8 pt-8 border-t border-[#D97706]/60">
              <button onClick={onOpenBooking} className={`${btn} border border-[#D97706] hover:bg-[#B24A22]`}>Book your journey →</button>
            </div>
          </div>
          <div className="relative py-4">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1/4 bg-[#B24A22]" />
            <div className="relative max-w-md mx-auto bg-[#15422C] border border-[#D97706] p-3">
              <img src={`${CDN}v1789936924/luss2axnhw8imchwkjnx.jpg`} alt="Ethiopian mountain view" loading="lazy" className="w-full aspect-square object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={`${wrap} py-24 md:py-36 grid lg:grid-cols-12 gap-12`}>
        <h2 className={`${h2} lg:col-span-5 text-[#15422C]`}>Hospitality is part of our heritage.</h2>
        <div className="lg:col-span-6 lg:col-start-7 space-y-6 text-lg leading-relaxed">
          <p>GORA draws inspiration from Ethiopia’s deep-rooted tradition of welcoming travelers and strangers with generosity, warmth and hospitality.</p>
          <p>Along the traditional paths of Ethiopia, offering someone food, coffee, shelter or simply a place to rest was more than an act of kindness. It was a reflection of who we are.</p>
          <p>At GORA, we believe this beautiful tradition deserves to live on in a modern world.</p>
          <blockquote className="serif pt-8 border-t-2 border-[#D97706] text-2xl md:text-3xl leading-snug text-[#B24A22]">
            “A traveler was never just passing through. There was always room to welcome them.”
          </blockquote>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#15422C] text-[#FBF9F4] py-24 md:py-32">
        <div className={wrap}>
          <h2 className={h2}>A tradition, carried forward.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Travel is not simply about showing people where to go. It is about making them feel welcome, sharing our stories and helping them discover the real Ethiopia.
          </p>
          <div className="mt-12 border-y border-[#D97706]/60 py-8 text-center">
            <h3 className="text-2xl">The Essence of GORA (ጎራ)</h3>
            <p className="mt-3 max-w-2xl mx-auto text-lg">An open door, an unhurried invitation, and authentic Ethiopian hospitality. Welcoming travelers not merely as visitors, but as honored guests.</p>
          </div>
          <dl className="mt-12">
            {values.map(([title, text]) => (
              <div key={title} className="grid md:grid-cols-2 gap-3 py-8 border-t border-white/20">
                <dt className="serif text-3xl md:text-4xl">{title}</dt>
                <dd className="text-lg text-white/80 max-w-lg">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Launch cards */}
      <section className={`${wrap} py-24 md:py-32`}>
        <h2 className={`${h2} text-[#15422C] mb-12`}>Choose your way in</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {launchCards.map((c, i) => (
            <Link key={c.title} to="/tours" className="group block">
              <Frame src={CDN + c.image}><p className="text-sm">{c.caption}</p></Frame>
              <h3 className="mt-4 text-lg uppercase tracking-wide">0{i + 1} • {c.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className={`${wrap} pb-24 md:pb-32`}>
        <h2 className={`${h2} text-[#15422C] mb-12`}>Places that stay with you</h2>
        <Placeholder items={destinations} empty="New destinations are on the way." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations?.map((d) => (
            <Link key={d.id} to={`/destinations/${d.id}`} className="group block">
              <Frame src={d.image}><h3 className="text-2xl">{d.name}</h3></Frame>
            </Link>
          ))}
        </div>
      </section>

      {/* Tours */}
      <section className={`${wrap} pb-24 md:pb-32`}>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <h2 className={`${h2} text-[#15422C]`}>Curated journeys</h2>
          <Link to="/tours" className="font-semibold text-[#B24A22] underline underline-offset-8">View all journeys</Link>
        </div>
        <Placeholder items={tours} empty="No journeys are listed yet. Tell us what you have in mind and we’ll plan it with you." />
        <div className="grid md:grid-cols-2 gap-8">
          {tours?.map((t) => (
            <Link key={t.id} to={`/tours/${t.id}`} className="group block">
              <Frame src={t.image}>
                <h3 className="text-2xl">{t.title}</h3>
                <p className="mt-1 text-sm">{t.daysCount || 1} {(t.daysCount || 1) === 1 ? 'day' : 'days'} • {t.route || 'Ethiopia'}</p>
              </Frame>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#B24A22] text-[#FBF9F4] text-center py-24 md:py-32 px-5">
        <h2 className="text-4xl md:text-6xl leading-[1.2]">Come as a traveler.<br />Feel at home.<br />Leave with a story.</h2>
        <button onClick={onOpenBooking} className={`${btn} mt-10 bg-[#FBF9F4] text-[#15422C] hover:bg-white`}>Plan your journey</button>
        <Lockup className="w-44 mx-auto mt-16" />
        <p className="mt-4 font-semibold">goraethiopia.com</p>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&family=Lora:wght@400;500&display=swap');
        .gora { font-family: Figtree, system-ui, sans-serif; }
        .gora h1, .gora h2, .gora h3, .gora .serif { font-family: Lora, Georgia, serif; }
        .gora a:focus-visible, .gora button:focus-visible { outline: 3px solid #D97706; outline-offset: 3px; }
        .door { position: absolute; top: 0; bottom: 0; width: 50%; z-index: 20; background: #15422C; pointer-events: none; box-shadow: inset 0 0 0 24px #15422C, inset 0 0 0 25px #D97706; }
        .door-left { left: 0; transform-origin: left; animation: openLeft 1.8s .3s cubic-bezier(.7,0,.2,1) forwards; }
        .door-right { right: 0; transform-origin: right; animation: openRight 1.8s .3s cubic-bezier(.7,0,.2,1) forwards; }
        @keyframes openLeft { to { transform: rotateY(-105deg); visibility: hidden; } }
        @keyframes openRight { to { transform: rotateY(105deg); visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .door { display: none; } }
      `}</style>
    </div>
  );
};

export default HomePage;