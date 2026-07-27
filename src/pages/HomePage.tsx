import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import dateSugar190gm from '../assets/date sugar 190gm.jpeg';
import dateSyrup from '../assets/date syrup.jpeg';
import ceoPhoto from '../assets/ceo photo.jpeg';
import teamPhoto from '../assets/team photo.jpeg';
import preparationImg from '../assets/preparation.png';

const featuredProducts = products.filter((p) =>
  ['lotus-delight', 'choco-bliss', 'kunafa-d8'].includes(p.id)
);

export default function HomePage() {
  const { addToCart } = useCart();
  const dateSugarProduct = products.find(p => p.id === 'date-sugar')!;
  const dateSyrupProduct = products.find(p => p.id === 'date-syrup')!;

  return (
    <div className="flex flex-col w-full relative overflow-hidden bg-background">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* ======================== HERO SECTION ======================== */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 lg:px-12 py-20 overflow-hidden z-10">
        {/* Background Radial Glow */}
        <div className="absolute inset-0 z-0 bg-surface">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] lg:w-[70vw] lg:h-[70vw] rounded-full bg-gradient-radial from-[#f5e0ba]/40 to-transparent opacity-80 blur-[80px]" />
        </div>

        <div className="max-w-[1280px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="w-12 h-px bg-primary/40 block" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-primary/70">Artisanal Harvest</span>
            </div>
            <h1
              className="font-headline text-[52px] lg:text-[72px] leading-[1.05] text-primary mb-6 lg:-mr-12 relative z-20"
              style={{ letterSpacing: '-0.02em' }}
            >
              Nature's Perfect Confection
            </h1>
            <p className="text-[18px] text-on-surface-variant leading-[1.6] max-w-md mb-10">
              Discover the profound richness of heritage dates, elevated with modern, gourmet infusions. A sensory experience crafted for the discerning palate.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/products"
                className="inline-flex items-center justify-center bg-secondary text-on-secondary px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-on-secondary-fixed transition-all duration-300 rounded shadow-[0_10px_40px_rgba(66,25,10,0.15)] hover:-translate-y-1"
              >
                Explore Collection
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center bg-transparent border border-primary text-primary px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-primary/5 transition-all duration-300 rounded"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6 lg:col-start-7 relative mt-12 lg:mt-0">
            <div className="relative w-full aspect-[4/5] lg:aspect-square overflow-hidden rounded-2xl shadow-[0_20px_80px_rgba(66,25,10,0.12)] group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMo2hWBMMmO0jCIAWigHVcoHURBt3EYt77wks17RIFxzVSFz-Z13ySqSDGa5UTEeFWE1KxrQaVZxyBaOA1l3NRKhQ5K-0yYya4sOICurK6Zd37y357NX3IOs_awQZJd3HZgvHa7UXp_M2cx3CiK0AHDkkBkdl5fdaxVH0pv63qQbHxJ9zBxcojcbbp2lGq1366eKDsLNT6vzSLiIxYvBlGaUJKAsJwuix3pkC-nR-w7xG0vB0t_i1h9G0qcAy4R3h0cuGTRQbeA6-t"
                alt="Premium heritage dates with pistachios and cocoa"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent mix-blend-overlay" />
            </div>
            {/* Floating Accent Card */}
            <div className="absolute -bottom-8 -left-8 lg:-bottom-12 lg:-left-16 bg-surface-container-lowest p-6 rounded-xl shadow-[0_15px_50px_rgba(66,25,10,0.08)] max-w-[240px] hidden md:block">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-secondary text-[20px]">workspace_premium</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">Hand Selected</span>
              </div>
              <p className="text-sm text-on-surface leading-relaxed">
                Each date is meticulously chosen for optimal size, texture, and natural sweetness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== SIGNATURE INFUSIONS ======================== */}
      <section className="relative py-20 px-4 lg:px-12 bg-surface-container-low z-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl lg:text-[48px] text-primary mb-4">Signature Infusions</h2>
              <p className="text-lg text-on-surface-variant">
                Our master confectioners transform nature's candy with unexpected, premium pairings.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-secondary text-xs font-semibold uppercase tracking-widest group hover:text-on-secondary-fixed transition-colors"
            >
              View All Flavors
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} offset={index === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================== HERITAGE SPLIT PANEL ======================== */}
      <section className="relative z-10 bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image Side */}
          <div className="relative min-h-[50vh] lg:min-h-[80vh] overflow-hidden">
            <img
              src={preparationImg}
              alt="Artisanal date preparation"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
            <div className="absolute inset-x-0 top-8 text-center z-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-white/70 bg-primary/30 backdrop-blur-sm px-4 py-2 rounded-full">
                Roots of Tradition
              </span>
            </div>
          </div>
          {/* Content Side */}
          <div className="flex flex-col justify-center px-8 py-20 lg:p-24 bg-[#f5e0ba]/10">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-6 block">Our Heritage</span>
            <h2 className="font-headline text-3xl lg:text-[52px] lg:leading-[1.1] text-primary mb-8">
              Rooted in Tradition, Crafted for Tomorrow.
            </h2>
            <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
              For generations, the cultivation of the perfect date has been more than agriculture; it is an art form. We honor this legacy by sourcing only from historic groves where the soil and sun perfectly align.
            </p>
            <p className="text-base text-on-surface-variant mb-12 opacity-80">
              Our meticulous process ensures that every harvest retains its natural integrity before being gently infused with modern flavors.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12 border-t border-primary/10 pt-8">
              <div>
                <span className="block font-headline text-[40px] text-secondary mb-2">100%</span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">Organic Sourcing</span>
              </div>
              <div>
                <span className="block font-headline text-[40px] text-secondary mb-2">Zero</span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">Artificial Additives</span>
              </div>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-widest border-b border-primary pb-1 w-max hover:text-secondary hover:border-secondary transition-colors"
            >
              Discover Our Process
            </Link>
          </div>
        </div>
      </section>

      {/* ======================== DATE SUGAR FEATURE ======================== */}
      <section className="relative py-20 px-4 lg:px-12 bg-surface z-10 overflow-hidden">
        <div className="max-w-[1280px] mx-auto relative">
          {/* Decorative bg */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-surface-container-high/50 blur-[100px] -z-10" />
          <div className="bg-surface-container-low rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 shadow-[0_30px_100px_rgba(66,25,10,0.05)] border border-outline-variant/20">
            {/* Image */}
            <div className="w-full lg:w-1/2 relative group">
              <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(66,25,10,0.1)]">
                <img
                  src={dateSugar190gm}
                  alt="D8 Date Sugar 190gm"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>
            {/* Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="inline-block bg-secondary-fixed text-on-secondary-container px-3 py-1 rounded text-[10px] font-semibold uppercase tracking-widest w-max mb-6">
                Pantry Essential
              </div>
              <h2 className="font-headline text-4xl lg:text-[52px] lg:leading-[1.1] text-primary mb-6">
                Pure Date Sugar.
              </h2>
              <p className="text-lg text-on-surface-variant mb-8 max-w-lg">
                A natural, unrefined alternative to conventional sweeteners. Made from 100% dehydrated, finely ground dates, retaining all the fiber and complex caramel notes of the fruit.
              </p>
              <ul className="flex flex-col gap-4 mb-10">
                {[
                  'Low glycemic index natural sweetener',
                  'Rich in potassium, magnesium, and antioxidants',
                  'Perfect for baking, coffee, or oatmeal',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary mt-0.5 text-[18px]">eco</span>
                    <span className="text-base text-on-surface">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-6 flex-wrap">
                <span className="font-headline text-2xl text-primary">
                  Rs. 249{' '}
                  <span className="text-sm text-on-surface-variant font-normal" style={{ fontFamily: 'Work Sans, sans-serif' }}>/ 190gm</span>
                </span>
                <button
                  onClick={() => addToCart(dateSugarProduct)}
                  className="bg-primary text-on-primary px-8 py-3 rounded text-xs font-semibold uppercase tracking-widest hover:bg-surface-tint transition-colors shadow-md"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== DATE SYRUP PROMO ======================== */}
      <section className="py-20 px-4 lg:px-12 bg-surface-container-low z-10 relative">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-24">
            {/* Image */}
            <div className="w-full lg:w-1/2 relative group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(66,25,10,0.1)]">
                <img
                  src={dateSyrup}
                  alt="D8 Date Syrup"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>
            {/* Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded text-[10px] font-semibold uppercase tracking-widest w-max mb-6">
                Premium Selection
              </div>
              <h2 className="font-headline text-4xl lg:text-[48px] lg:leading-[1.1] text-primary mb-6">
                Rich Date Syrup.
              </h2>
              <p className="text-lg text-on-surface-variant mb-8">
                Rich, velvety liquid sweetener made from pure date extract. Perfect for pancakes, desserts, teas, and gourmet marinades.
              </p>
              <div className="flex items-center gap-6 flex-wrap">
                <span className="font-headline text-2xl text-primary">Rs. 949</span>
                <button
                  onClick={() => addToCart(dateSyrupProduct)}
                  className="bg-secondary text-on-secondary px-8 py-3 rounded text-xs font-semibold uppercase tracking-widest hover:bg-on-secondary-fixed transition-colors shadow-md"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== CEO QUOTE SECTION ======================== */}
      <section className="py-20 px-4 lg:px-12 bg-primary text-on-primary z-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full border-[60px] border-on-primary" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full border-[40px] border-on-primary" />
        </div>
        <div className="max-w-[1280px] mx-auto text-center relative z-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-on-primary/60 mb-8 block">From Our Founder</span>
          <blockquote className="font-headline text-2xl lg:text-[36px] leading-[1.4] text-on-primary max-w-4xl mx-auto mb-10 italic">
            "To redefine the luxury snacking experience by elevating nature's oldest confection through mindful craftsmanship."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img
              src={ceoPhoto}
              alt="D8 Dates Founder"
              className="w-14 h-14 rounded-full object-cover border-2 border-on-primary/30 shadow-lg"
            />
            <div className="text-left">
              <p className="font-semibold text-on-primary text-sm">Founder & CEO</p>
              <p className="text-on-primary/60 text-xs">D8 Gourmet Date Oasis</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
