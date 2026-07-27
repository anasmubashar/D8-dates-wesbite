import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const shippingFee = 200;
  const total = subtotal + shippingFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      clearCart();
      navigate('/success');
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-20 px-4 min-h-[70vh] flex flex-col items-center justify-center">
        <span className="material-symbols-outlined text-[64px] text-on-surface-variant/30 mb-6">shopping_bag</span>
        <h2 className="font-headline text-3xl text-primary mb-4">Your cart is empty</h2>
        <p className="text-on-surface-variant mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button 
          onClick={() => navigate('/products')}
          className="bg-primary text-on-primary px-8 py-3 rounded text-xs font-semibold uppercase tracking-widest hover:bg-surface-tint transition-colors shadow-md"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 lg:px-12 bg-background min-h-screen">
      <div className="max-w-[1280px] mx-auto">
        <h1 className="font-headline text-4xl lg:text-5xl text-primary mb-12">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              
              {/* Contact Info */}
              <section>
                <h3 className="font-headline text-2xl text-primary mb-6 pb-2 border-b border-outline-variant/30">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">Email Address</label>
                    <input required type="email" placeholder="jane@example.com" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">First Name</label>
                    <input required type="text" placeholder="Jane" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">Last Name</label>
                    <input required type="text" placeholder="Doe" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section>
                <h3 className="font-headline text-2xl text-primary mb-6 pb-2 border-b border-outline-variant/30">Shipping Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">Street Address</label>
                    <input required type="text" placeholder="123 Palm Grove St" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">City</label>
                    <input required type="text" placeholder="Karachi" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">Postal Code</label>
                    <input required type="text" placeholder="75000" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">Phone Number</label>
                    <input required type="tel" placeholder="+92 300 1234567" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded py-3 px-4 text-sm text-primary focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
              </section>

              {/* Payment Info */}
              <section>
                <h3 className="font-headline text-2xl text-primary mb-6 pb-2 border-b border-outline-variant/30">Payment Method</h3>
                <div className="bg-surface-container-low p-6 rounded-lg border border-outline-variant/30 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[24px]">payments</span>
                  </div>
                  <div>
                    <h4 className="font-headline text-lg text-primary mb-1">Cash on Delivery (COD)</h4>
                    <p className="text-sm text-on-surface-variant">Pay in cash when your order is delivered to your doorstep.</p>
                  </div>
                </div>
              </section>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-on-primary py-5 rounded text-sm font-semibold uppercase tracking-widest hover:bg-surface-tint transition-colors shadow-lg flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">local_shipping</span>
                    Place Order (Rs. {total.toLocaleString()})
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_rgba(66,25,10,0.03)] border border-outline-variant/10 p-8 lg:sticky lg:top-32">
            <h3 className="font-headline text-2xl text-primary mb-6">Order Summary</h3>
            
            <div className="flex flex-col gap-4 mb-8 max-h-[400px] overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded overflow-hidden bg-surface-container-low flex-shrink-0 relative border border-outline-variant/20">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-2 -right-2 bg-secondary text-on-secondary text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex justify-between items-center">
                    <span className="font-headline text-base text-primary">{item.product.name}</span>
                    <span className="text-sm font-semibold text-primary">Rs. {(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-6 border-t border-outline-variant/30">
              <div className="flex justify-between items-center text-sm text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-medium text-primary">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-on-surface-variant">
                <span>Shipping</span>
                <span className="font-medium text-primary">Rs. {shippingFee.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-6 border-t border-outline-variant/30">
              <span className="font-headline text-xl text-primary">Total</span>
              <div className="flex flex-col items-end">
                <span className="font-headline text-3xl text-primary">Rs. {total.toLocaleString()}</span>
                <span className="text-[10px] text-on-surface-variant/70 uppercase tracking-widest mt-1">Including Taxes</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
