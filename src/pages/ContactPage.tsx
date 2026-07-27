import { useState } from 'react';
import contactHeroDates from '../assets/contact_hero_dates.jpg';
import handwrittenLetter from '../assets/handwritten_letter.jpg';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Select an inquiry type',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: 'Select an inquiry type', message: '' });
  };

  return (
    <div className="flex flex-col w-full">

      {/* ======================== HERO SECTION ======================== */}
      <section className="w-full bg-background pt-32 pb-20 px-4 lg:px-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-primary/40 block" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">Get in Touch</span>
            </div>
            
            <h1
              className="font-headline text-5xl lg:text-[64px] text-primary mb-8 leading-[1.1]"
              style={{ letterSpacing: '-0.02em' }}
            >
              Let's discuss your<br />
              <span className="italic text-surface-tint">heritage</span> experience.
            </h1>
            
            <p className="text-base text-on-surface-variant max-w-md mb-12 leading-[1.75]">
              Whether you have a question about our artisanal process, bespoke orders, or simply want to connect—our dedicated team is here to assist you with the highest level of care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {/* Visit Us */}
              <div className="flex flex-col">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center mb-5 text-primary">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                </div>
                <h3 className="font-headline text-xl text-primary mb-3">Visit Us</h3>
                <div className="text-sm text-on-surface-variant leading-relaxed">
                  <p>D8 Heritage Estate</p>
                  <p>142 Date Palm Grove</p>
                  <p>Al Ain, UAE</p>
                </div>
              </div>
              
              {/* Reach Out */}
              <div className="flex flex-col">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center mb-5 text-primary">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
                </div>
                <h3 className="font-headline text-xl text-primary mb-3">Reach Out</h3>
                <div className="text-sm text-on-surface-variant leading-relaxed mb-3">
                  <p>concierge@d8dates.com</p>
                  <p>+971 4 123 4567</p>
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-widest text-surface-tint">Mon-Fri, 9am - 6pm</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-xl overflow-hidden shadow-[0_30px_80px_rgba(66,25,10,0.08)] aspect-[4/5]">
              <img
                src={contactHeroDates}
                alt="Premium dates"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ======================== CONTACT FORM SECTION ======================== */}
      <section className="w-full bg-surface-container-low py-24 px-4 lg:px-12 border-t border-outline-variant/10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left: Letter Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/10 overflow-hidden flex flex-col h-full max-h-[800px]">
            <div className="py-4 text-center border-b border-outline-variant/10">
              <span className="text-sm font-semibold text-primary">Contact Us</span>
            </div>
            <div className="flex-1 relative bg-surface-container">
              <img 
                src={handwrittenLetter} 
                alt="Handwritten letter" 
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>
          </div>

          {/* Right: Form Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/10 p-10 lg:p-14">
            <h2 className="font-headline text-3xl text-primary mb-10">Send an Inquiry</h2>

            {submitted && (
              <div className="mb-8 p-4 bg-secondary/10 text-secondary border border-secondary/20 rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                <p className="text-sm font-semibold">Message sent! We'll be in touch soon.</p>
              </div>
            )}

            <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70" htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g. Jane Doe"
                  required
                  className="w-full bg-transparent border-b border-outline-variant/30 py-3 px-0 text-sm text-primary focus:outline-none focus:border-primary transition-colors placeholder:text-outline-variant/50"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  required
                  className="w-full bg-transparent border-b border-outline-variant/30 py-3 px-0 text-sm text-primary focus:outline-none focus:border-primary transition-colors placeholder:text-outline-variant/50"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70" htmlFor="subject">Subject</label>
                <div className="relative">
                  <select
                    id="subject"
                    className="w-full bg-transparent border-b border-outline-variant/30 py-3 px-0 text-sm text-primary focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option disabled>Select an inquiry type</option>
                    <option>Bespoke Orders</option>
                    <option>Corporate Gifting</option>
                    <option>Product Questions</option>
                    <option>Other</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-primary/50 pointer-events-none text-[20px]">expand_more</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="How can we assist you today?"
                  required
                  className="w-full bg-transparent border-b border-outline-variant/30 py-3 px-0 text-sm text-primary focus:outline-none focus:border-primary transition-colors resize-none placeholder:text-outline-variant/50"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              
              <button
                type="submit"
                className="bg-primary text-on-primary py-4 px-8 mt-4 rounded text-xs font-semibold uppercase tracking-widest hover:bg-surface-tint transition-colors shadow-sm w-full lg:w-auto self-start"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
