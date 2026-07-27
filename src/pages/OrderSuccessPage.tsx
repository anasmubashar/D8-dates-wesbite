import { Link } from 'react-router-dom';

export default function OrderSuccessPage() {
  const orderNumber = Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center pt-32 pb-20 px-4 bg-background">
      <div className="max-w-md w-full bg-surface-container-lowest p-10 md:p-14 rounded-2xl shadow-xl border border-outline-variant/10 text-center relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-8 border border-secondary/20 shadow-inner">
            <span className="material-symbols-outlined text-[40px]">check_circle</span>
          </div>
          
          <h1 className="font-headline text-4xl text-primary mb-4">Thank You!</h1>
          <p className="text-on-surface-variant mb-2">
            Your artisanal dates are being prepared for dispatch.
          </p>
          
          <div className="bg-surface-container-low py-3 px-6 rounded-lg border border-outline-variant/20 my-8">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant block mb-1">Order Number</span>
            <span className="font-headline text-xl text-primary">#{orderNumber}</span>
          </div>
          
          <p className="text-sm text-on-surface-variant mb-10 leading-relaxed">
            We've sent a confirmation email with your order details and tracking information.
          </p>
          
          <Link
            to="/products"
            className="w-full bg-primary text-on-primary py-4 rounded text-sm font-semibold uppercase tracking-widest hover:bg-surface-tint transition-colors shadow-lg block"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
