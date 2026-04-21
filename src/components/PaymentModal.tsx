import { useState, useEffect, useRef } from 'react';
import { X, Smartphone, Building2, Banknote, CreditCard, Check, Loader2, Shield, Lock } from 'lucide-react';
import { paymentMethods } from '../config';
import { useCart } from '../contexts/CartContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface PaymentFormData {
  phoneNumber: string;
  transactionId: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  branchName: string;
}

export default function PaymentModal({ isOpen, onClose, onSuccess }: PaymentModalProps) {
  const { totalPrice, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [step, setStep] = useState<'method' | 'details' | 'processing' | 'success'>('method');
  const [formData, setFormData] = useState<PaymentFormData>({
    phoneNumber: '',
    transactionId: '',
    accountName: '',
    accountNumber: '',
    bankName: '',
    branchName: '',
  });
  const [errors, setErrors] = useState<Partial<PaymentFormData>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  const deliveryFee = 60;
  const totalAmount = totalPrice + deliveryFee;

  // Close on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step !== 'processing' && step !== 'success') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, step]);

  // Reset when opening
  useEffect(() => {
    if (isOpen) {
      setStep('method');
      setSelectedMethod(null);
      setFormData({
        phoneNumber: '',
        transactionId: '',
        accountName: '',
        accountNumber: '',
        bankName: '',
        branchName: '',
      });
      setErrors({});
    }
  }, [isOpen]);

  const getPaymentIcon = (id: string) => {
    switch (id) {
      case 'bkash': return <Smartphone className="w-8 h-8" />;
      case 'nagad': return <Smartphone className="w-8 h-8" />;
      case 'bank': return <Building2 className="w-8 h-8" />;
      case 'cod': return <Banknote className="w-8 h-8" />;
      default: return <CreditCard className="w-8 h-8" />;
    }
  };

  const validateForm = () => {
    const newErrors: Partial<PaymentFormData> = {};
    
    if (selectedMethod === 'bkash' || selectedMethod === 'nagad') {
      if (!formData.phoneNumber || formData.phoneNumber.length < 11) {
        newErrors.phoneNumber = 'Valid phone number required';
      }
      if (!formData.transactionId) {
        newErrors.transactionId = 'Transaction ID required';
      }
    }
    
    if (selectedMethod === 'bank') {
      if (!formData.accountName) {
        newErrors.accountName = 'Account name required';
      }
      if (!formData.accountNumber) {
        newErrors.accountNumber = 'Account number required';
      }
      if (!formData.bankName) {
        newErrors.bankName = 'Bank name required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    
    setStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        clearCart();
        onSuccess();
        onClose();
      }, 2000);
    }, 2000);
  };

  const handleInputChange = (field: keyof PaymentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={step !== 'processing' && step !== 'success' ? onClose : undefined} />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-void-dark border border-white/10 rounded-3xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-4 md:p-6 border-b border-white/10 bg-void-dark/95 backdrop-blur-xl">
          <div>
            <h2 className="text-xl md:text-2xl font-display text-white">
              {step === 'method' && 'Select Payment'}
              {step === 'details' && 'Payment Details'}
              {step === 'processing' && 'Processing...'}
              {step === 'success' && 'Payment Successful!'}
            </h2>
            {step === 'method' && (
              <p className="text-white/50 text-sm">Choose your preferred payment method</p>
            )}
          </div>
          {step !== 'processing' && step !== 'success' && (
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {/* Step 1: Select Payment Method */}
          {step === 'method' && (
            <div className="space-y-4">
              {/* Order Summary */}
              <div className="bg-white/5 rounded-xl p-4 mb-6">
                <div className="flex justify-between text-white/60 mb-2">
                  <span>Subtotal</span>
                  <span>৳{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/60 mb-2">
                  <span>Delivery Fee</span>
                  <span>৳{deliveryFee}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-white font-bold text-lg">
                  <span>Total</span>
                  <span className="text-neon-cyan">৳{totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => {
                      setSelectedMethod(method.id);
                      if (method.id === 'cod') {
                        handleSubmit();
                      } else {
                        setStep('details');
                      }
                    }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                      selectedMethod === method.id
                        ? 'border-neon-cyan bg-neon-cyan/10'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${method.color}20` }}
                    >
                      <div style={{ color: method.color }}>
                        {getPaymentIcon(method.id)}
                      </div>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium text-lg">{method.name}</p>
                      <p className="text-white/50 text-sm">
                        {method.id === 'cod' ? 'Pay when you receive' : 'Fast & Secure payment'}
                      </p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedMethod === method.id ? 'border-neon-cyan bg-neon-cyan' : 'border-white/30'
                    }`}>
                      {selectedMethod === method.id && <Check className="w-4 h-4 text-void-black" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 mt-6 text-white/40 text-sm">
                <Lock className="w-4 h-4" />
                <span>Secure SSL Encrypted Payment</span>
              </div>
            </div>
          )}

          {/* Step 2: Payment Details */}
          {step === 'details' && selectedMethod && (
            <div className="space-y-4">
              {/* Selected Method Display */}
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl mb-4">
                <button
                  onClick={() => setStep('method')}
                  className="text-white/50 hover:text-white text-sm"
                >
                  ← Back
                </button>
                <div className="flex-1 text-right">
                  <p className="text-white font-medium">
                    {paymentMethods.find(m => m.id === selectedMethod)?.name}
                  </p>
                  <p className="text-neon-cyan font-bold">৳{totalAmount.toLocaleString()}</p>
                </div>
              </div>

              {/* bKash / Nagad Form */}
              {(selectedMethod === 'bkash' || selectedMethod === 'nagad') && (
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-white/70 text-sm mb-2">Send money to:</p>
                    <p className="text-white font-bold text-lg">+880 1540-597276</p>
                    <p className="text-neon-cyan text-sm">Amar Bazar</p>
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2">
                      Your {selectedMethod === 'bkash' ? 'bKash' : 'Nagad'} Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50">+880</span>
                      <input
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="1XXXXXXXXX"
                        className={`w-full pl-16 pr-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors ${
                          errors.phoneNumber ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                    </div>
                    {errors.phoneNumber && <p className="text-red-400 text-xs mt-1">{errors.phoneNumber}</p>}
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2">Transaction ID *</label>
                    <input
                      type="text"
                      value={formData.transactionId}
                      onChange={(e) => handleInputChange('transactionId', e.target.value.toUpperCase())}
                      placeholder="Enter transaction ID"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors ${
                        errors.transactionId ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.transactionId && <p className="text-red-400 text-xs mt-1">{errors.transactionId}</p>}
                  </div>
                </div>
              )}

              {/* Bank Transfer Form */}
              {selectedMethod === 'bank' && (
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-white/70 text-sm mb-2">Bank Account:</p>
                    <p className="text-white font-bold">Amar Bazar Ltd.</p>
                    <p className="text-white/70 text-sm">Account: 1234567890123</p>
                    <p className="text-white/70 text-sm">Bank: Dutch-Bangla Bank</p>
                    <p className="text-white/70 text-sm">Branch: Gulshan</p>
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2">Your Bank Name *</label>
                    <input
                      type="text"
                      value={formData.bankName}
                      onChange={(e) => handleInputChange('bankName', e.target.value)}
                      placeholder="e.g., Dutch-Bangla Bank"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors ${
                        errors.bankName ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.bankName && <p className="text-red-400 text-xs mt-1">{errors.bankName}</p>}
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2">Account Holder Name *</label>
                    <input
                      type="text"
                      value={formData.accountName}
                      onChange={(e) => handleInputChange('accountName', e.target.value)}
                      placeholder="Enter account holder name"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors ${
                        errors.accountName ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.accountName && <p className="text-red-400 text-xs mt-1">{errors.accountName}</p>}
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm mb-2">Account Number *</label>
                    <input
                      type="text"
                      value={formData.accountNumber}
                      onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                      placeholder="Enter account number"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 transition-colors ${
                        errors.accountNumber ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.accountNumber && <p className="text-red-400 text-xs mt-1">{errors.accountNumber}</p>}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-void-black font-display text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-neon-cyan/30 transition-all mt-6"
              >
                Confirm Payment ৳{totalAmount.toLocaleString()}
              </button>
            </div>
          )}

          {/* Step 3: Processing */}
          {step === 'processing' && (
            <div className="py-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-neon-cyan animate-spin" />
              </div>
              <h3 className="text-xl font-display text-white mb-2">Processing Payment</h3>
              <p className="text-white/50">Please wait while we verify your payment...</p>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <div className="py-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-display text-white mb-2">Payment Successful!</h3>
              <p className="text-white/50 mb-4">Thank you for shopping with Amar Bazar</p>
              <div className="bg-white/5 rounded-xl p-4 inline-block">
                <p className="text-white/60 text-sm">Order Total</p>
                <p className="text-neon-cyan font-bold text-xl">৳{totalAmount.toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {step === 'method' && (
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center justify-center gap-4 text-white/40 text-xs">
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center gap-1">
                <Lock className="w-4 h-4" />
                <span>256-bit Encryption</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
