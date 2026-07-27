import { useState } from 'react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [sortBy, setSortBy] = useState('Featured');

  const filtered = products
    .filter((p) => activeCategory === 'All Products' || p.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      return 0;
    });

  const maxPrice = Math.max(...products.map((p) => p.price));
  const minPrice = Math.min(...products.map((p) => p.price));

  return (
    <div className="flex flex-col w-full bg-background">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-12 w-full pt-32 pb-20">

        {/* ======================== PAGE HEADER ======================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h1
              className="font-headline text-5xl lg:text-[56px] text-primary mb-4"
              style={{ letterSpacing: '-0.02em' }}
            >
              The Collection
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Discover our curated selection of artisanal dates, meticulously sourced and crafted to elevate your sensory experience. Each offering reflects our commitment to heritage and uncompromised quality.
            </p>
          </div>
          {/* Sort By */}
          <div className="flex items-center gap-4 text-xs text-on-surface-variant uppercase tracking-widest bg-surface-container-low px-6 py-3 rounded-full border border-outline-variant/30">
            <span>Sort By:</span>
            <select
              className="bg-transparent text-primary text-xs font-semibold focus:outline-none cursor-pointer appearance-none pr-2"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option>Featured</option>
              <option>Newest Arrivals</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
            <span className="material-symbols-outlined text-[18px] -ml-2">expand_more</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">

          {/* ======================== SIDEBAR FILTERS ======================== */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-28 space-y-10">

              {/* Categories */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-5 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">category</span>
                  Categories
                </h3>
                <div className="flex flex-col gap-3">
                  {categories.map((cat) => {
                    const count = cat === 'All Products' ? products.length : products.filter((p) => p.category === cat).length;
                    return (
                      <label
                        key={cat}
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => setActiveCategory(cat)}
                      >
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                            activeCategory === cat
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container-high text-transparent group-hover:bg-outline-variant'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[14px]">check</span>
                        </div>
                        <span
                          className={`text-sm transition-colors ${
                            activeCategory === cat ? 'text-primary font-semibold' : 'text-on-surface-variant group-hover:text-primary'
                          }`}
                        >
                          {cat}
                        </span>
                        <span className="ml-auto text-xs text-on-surface-variant">{count}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Price Range Display */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-5 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">payments</span>
                  Price Range
                </h3>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 bg-surface-container-low px-4 py-2 rounded border border-outline-variant/20">
                    <span className="text-[10px] text-on-surface-variant block mb-1 uppercase tracking-widest">Min</span>
                    <span className="text-sm font-semibold text-primary">Rs. {minPrice}</span>
                  </div>
                  <span className="text-outline-variant">—</span>
                  <div className="flex-1 bg-surface-container-low px-4 py-2 rounded border border-outline-variant/20">
                    <span className="text-[10px] text-on-surface-variant block mb-1 uppercase tracking-widest">Max</span>
                    <span className="text-sm font-semibold text-primary">Rs. {maxPrice}</span>
                  </div>
                </div>
              </div>

              {/* Seasonal Highlight */}
              <div className="bg-surface-container p-6 rounded-lg relative overflow-hidden group cursor-pointer border border-outline-variant/20">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors z-0" />
                <div className="relative z-10 flex flex-col items-start gap-3">
                  <span className="bg-secondary text-on-secondary px-3 py-1 rounded text-[10px] font-semibold uppercase tracking-widest">New</span>
                  <h4 className="font-headline text-lg text-primary leading-tight">The Ramadan Assortment</h4>
                  <p className="text-sm text-on-surface-variant">Discover our limited edition seasonal box.</p>
                  <button className="mt-1 text-[11px] uppercase tracking-widest text-primary border-b border-primary pb-0.5 group-hover:text-secondary group-hover:border-secondary transition-colors font-semibold">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* ======================== PRODUCT GRID ======================== */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-on-surface-variant">
                <span className="material-symbols-outlined text-[48px] mb-4 opacity-30">inventory_2</span>
                <p className="text-lg">No products found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
                {filtered.map((product, index) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
