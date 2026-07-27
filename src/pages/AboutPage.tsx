import ceoPhoto from '../assets/ceo photo.jpeg';
import teamPhoto from '../assets/team photo.jpeg';
import harvestedDatesImg from '../assets/harvested_dates.jpg';
import d8Logo from '../assets/d8 logo.jpeg';
import palmGroveImg from '../assets/palm_grove.jpg';
import spicedDatesImg from '../assets/spiced_dates.jpg';

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-background">

      {/* ======================== HERO SECTION ======================== */}
      <section className="w-full pt-32 pb-20 px-4 lg:px-12 text-center relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#f5e0ba]/30 rounded-full blur-3xl -z-10" />
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-primary/30" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Est. 2020</span>
            <div className="w-16 h-px bg-primary/30" />
          </div>
          <h1
            className="font-headline text-5xl lg:text-[72px] text-primary mb-6"
            style={{ letterSpacing: '-0.02em', lineHeight: '1.05' }}
          >
            Rooted in Heritage
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            A journey from ancient groves to modern palates. We create artisanal flavored dates, honoring the entire natural motion and the timeless craft of harvesting.
          </p>
          <div className="flex justify-center mt-10">
            <span className="material-symbols-outlined text-primary/40 animate-bounce text-[32px]">expand_more</span>
          </div>
        </div>
      </section>

      {/* ======================== OUR STORY - SPLIT SECTION ======================== */}
      <section className="px-4 lg:px-12 py-20 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT — Text Content */}
          <div className="flex flex-col justify-center">
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-px bg-primary/40 block" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/70"
              >Our Story</span>
            </div>

            {/* Headline */}
            <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[1.2] text-primary mb-7">
              A Legacy Cultivated in the Desert Sun
            </h2>

            {/* Body copy */}
            <p className="text-sm text-on-surface-variant leading-[1.75] mb-5">
              It began with a profound respect for the date palm—a symbol of resilience and
              sustenance. For generations, the art of cultivating perfect dates has been passed
              down, relying on the subtle balance of arid heat, cool nights, and patient care.
            </p>
            <p className="text-sm text-on-surface-variant leading-[1.75] mb-10">
              D8 was born from a desire to share this heirloom quality with the world, while
              introducing unexpected, complementary flavors. We don't just grow fruit; we curate a
              sensory experience that honors the ancient traditions of agriculture.
            </p>

            {/* CTA */}
            <button className="inline-flex items-center gap-3 group w-max">
              <span className="w-7 h-7 rounded-full border border-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <span className="material-symbols-outlined text-[14px]">play_arrow</span>
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-primary group-hover:text-secondary transition-colors">
                Watch the Film
              </span>
            </button>
          </div>

          {/* RIGHT — Large B&W Image with D8 Badge */}
          <div className="relative">
            {/* Main photo */}
            <div className="relative rounded-xl overflow-hidden shadow-[0_30px_80px_rgba(66,25,10,0.12)] aspect-[4/5]">
              <img
                src={harvestedDatesImg}
                alt="Artisanal date harvest — hands holding dates"
                className="w-full h-full object-cover"
              />
              {/* Subtle dark overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            {/* D8 Badge — overlapping bottom-left */}
            <div className="absolute -bottom-8 left-6 w-24 h-24 rounded-full bg-surface shadow-[0_8px_30px_rgba(66,25,10,0.15)] border border-outline-variant/40 overflow-hidden flex items-center justify-center z-10">
              <img
                src={d8Logo}
                alt="D8 Flavored Dates"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ======================== THE PROCESS ======================== */}
      <section className="bg-surface-container-low py-20 px-4 lg:px-12">
        <div className="max-w-[1280px] mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-px bg-primary/40 block" />
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">The Craft</span>
              </div>
              <h2 className="font-headline text-4xl lg:text-[42px] text-primary leading-tight">
                Artisanal Process,<br />Natural Ingredients
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed md:pb-2">
              Every date is hand-selected and slowly infused with natural flavors, ensuring the integrity of the fruit is preserved while elevating its taste profile.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column (Span 7) */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-8 lg:p-12 rounded-xl shadow-[0_10px_30px_rgba(66,25,10,0.03)] flex flex-col h-full border border-outline-variant/10">
              <div className="mb-10">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary block mb-3">01. Sourcing</span>
                <h3 className="font-headline text-2xl lg:text-3xl text-primary mb-4">Single-Origin Excellence</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed max-w-md">
                  We partner exclusively with multi-generational farmers who practice sustainable agriculture, allowing the soil to rest and the palms to thrive naturally without synthetic intervention.
                </p>
              </div>
              <div className="mt-auto rounded-lg overflow-hidden aspect-[16/9] shadow-sm">
                <img src={palmGroveImg} alt="Date palm grove at dawn" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right Column (Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Card 1 */}
              <div className="bg-surface-container-lowest p-8 lg:p-10 rounded-xl shadow-[0_10px_30px_rgba(66,25,10,0.03)] border border-outline-variant/10 flex-1 flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary block mb-3">02. Infusion</span>
                <h3 className="font-headline text-2xl text-primary mb-4">Slow Cured Flavors</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-8">
                  Using essential oils and organic spices, we cold-infuse the dates, allowing them to absorb subtle notes over weeks.
                </p>
                <div className="mt-auto rounded-lg overflow-hidden aspect-square shadow-sm">
                  <img src={spicedDatesImg} alt="Dates infused with spices" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-primary text-on-primary p-8 lg:p-10 rounded-xl shadow-lg border border-primary-container relative overflow-hidden flex flex-col justify-between min-h-[300px]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-on-primary/60 block mb-3 relative z-10">03. Purity</span>
                  <h3 className="font-headline text-2xl text-on-primary relative z-10">100% Natural</h3>
                </div>
                
                <div className="flex justify-center relative z-10 my-6">
                  <div className="w-28 h-28 rounded-full border-2 border-on-primary/30 flex flex-col items-center justify-center relative group">
                    <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-secondary transition-colors duration-500" />
                    <span className="font-headline text-4xl leading-none">0</span>
                    <span className="text-[9px] font-semibold uppercase tracking-widest mt-1 text-on-primary/80">Additives</span>
                  </div>
                </div>

                <p className="text-sm text-on-primary/90 text-center relative z-10 leading-relaxed mt-auto">
                  No artificial syrups or preservatives.<br />Just pure fruit and botanical elements.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================== MISSION STATEMENT ======================== */}
      <section className="py-20 px-4 lg:px-12 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-16 h-16 rounded-full border-2 border-primary/20 flex items-center justify-center">
              <span className="font-headline text-primary font-bold text-xl">D8</span>
            </div>
          </div>
          <blockquote className="font-headline text-2xl lg:text-[36px] leading-[1.4] text-primary italic mb-12">
            "To redefine the luxury snacking experience by elevating nature's oldest confection through mindful craftsmanship."
          </blockquote>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-outline-variant/30 pt-12">
            {[
              { title: 'Heritage', desc: 'Respecting natural and traditional farming techniques while raising flavoring standards to new quality levels.' },
              { title: 'Innovation', desc: 'Translating flavors from across the world, harmonized with the profundity of the date, and curated to be equally sustainable.' },
              { title: 'Sustainability', desc: 'Packaging with eco-friendly materials, sourcing from farms whose sustainability and ethical practices meet our standards.' },
            ].map((item) => (
              <div key={item.title} className="text-left">
                <h4 className="font-semibold text-xs uppercase tracking-widest text-secondary mb-3">{item.title}</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== MEET THE TEAM ======================== */}
      <section className="py-20 px-4 lg:px-12 bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-4 block">The People</span>
            <h2 className="font-headline text-4xl text-primary">Crafted by Passionate Hands</h2>
          </div>
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(66,25,10,0.1)]">
                <img src={teamPhoto} alt="D8 Team" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex flex-col gap-8">
              <div className="flex items-center gap-6">
                <img
                  src={ceoPhoto}
                  alt="Founder"
                  className="w-28 h-28 flex-shrink-0 rounded-full object-cover shadow-lg border-2 border-surface"
                />
                <div>
                  <h4 className="font-headline text-2xl text-primary mb-1">Usman Ashfaq</h4>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary mb-2 block">Founder & CEO</span>
                  <p className="text-sm text-on-surface-variant">
                    With a background in business administration and a deep passion for culinary heritage, our founder set out to bridge tradition and modernity through the humble date.
                  </p>
                </div>
              </div>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Our small but dedicated team of artisans, flavor scientists, and heritage farmers work together to ensure every product that bears the D8 name is worthy of your table.
              </p>
              <div className="grid grid-cols-3 gap-6 border-t border-outline-variant/30 pt-8">
                {[
                  { stat: '5+', label: 'Years of Craft' },
                  { stat: '12', label: 'Signature Products' },
                  { stat: '1000+', label: 'Happy Customers' },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="block font-headline text-3xl text-secondary mb-1">{item.stat}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
