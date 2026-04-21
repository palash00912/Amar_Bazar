import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';
import PaymentModal from './PaymentModal';

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalItems, totalPrice } = useCart();
  const [showPayment, setShowPayment] = useState(false);

  if (!isCartOpen) return null;

  const handlePaymentSuccess = () => {
    setIsCartOpen(false);
  };

  return (
    <>
      <div className="fixed inset-0 z-[100]">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        />

        {/* Drawer */}
        <div className="absolute right-0 top-0 h-full w-full max-w-md bg-void-dark border-l border-white/10 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-neon-cyan" />
              <h2 className="text-xl font-display text-white">
                Your Cart ({totalItems})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              // Empty Cart
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
                  <ShoppingBag className="w-12 h-12 text-white/30" />
                </div>
                <h3 className="text-xl font-display text-white">Your cart is empty</h3>
                <p className="text-white/50">Add some products to get started!</p>
              </div>
            ) : (
              // Cart Items
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">{item.name}</h4>
                      <p className="text-neon-cyan font-bold">৳{item.price.toLocaleString()}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-3 h-3 text-white" />
                          </button>
                          <span className="text-white w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-3 h-3 text-white" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 border-t border-white/10 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/60">Subtotal</span>
                <span className="text-xl font-bold text-white">৳{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">Delivery Fee</span>
                <span className="text-white/60">৳60</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-white/10">
                <span className="text-white font-medium">Total</span>
                <span className="text-2xl font-bold text-neon-cyan">৳{(totalPrice + 60).toLocaleString()}</span>
              </div>
              <button
                onClick={() => setShowPayment(true)}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-void-black font-display text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-neon-cyan/30 transition-all"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        onSuccess={handlePaymentSuccess}
      />
    </>
  );
}
