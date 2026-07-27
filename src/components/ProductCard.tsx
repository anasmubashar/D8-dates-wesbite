import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  offset?: boolean;
}

export default function ProductCard({ product, offset = false }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className={`group flex flex-col relative ${offset ? 'lg:mt-12' : ''}`}>
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-surface/90 backdrop-blur text-primary px-3 py-1 rounded text-[10px] font-semibold uppercase tracking-widest shadow-sm">
            {product.badge}
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-surface-container-lowest rounded-lg overflow-hidden mb-5 shadow-[0_20px_40px_rgba(66,25,10,0.03)] group-hover:shadow-[0_30px_60px_rgba(66,25,10,0.08)] transition-shadow duration-500">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Quick Add Overlay */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-primary text-on-primary py-3 rounded text-xs font-semibold uppercase tracking-widest hover:bg-secondary transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 px-1">
        <div className="flex justify-between items-start mb-2">
          <h3
            className="font-headline text-lg text-primary group-hover:text-secondary transition-colors leading-tight"
          >
            {product.name}
          </h3>
          <span className="text-base font-semibold text-primary ml-3 whitespace-nowrap">
            Rs. {product.price.toLocaleString()}
          </span>
        </div>
        <p className="text-sm text-on-surface-variant mb-4 line-clamp-2">{product.description}</p>
        {/* Rating */}
        <div className="mt-auto flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="material-symbols-outlined text-[14px] text-primary"
              style={{ fontVariationSettings: i < Math.floor(product.rating) ? "'FILL' 1" : "'FILL' 0" }}
            >
              star
            </span>
          ))}
          <span className="text-[11px] text-on-surface-variant ml-1">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
}
