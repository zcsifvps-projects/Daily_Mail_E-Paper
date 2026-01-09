// components/epaper/SubscriptionModal.tsx
import React, { useState, useEffect } from 'react';
import type { SubscriptionPlan, CorporateFormData } from '../../types';
import { Check, ArrowLeft, Building, Smartphone, CreditCard, Landmark } from 'lucide-react';

/* ------------------------------------------------------------------ */
/* COLOR CONSTANTS                                                     */
/* ------------------------------------------------------------------ */
const PRIMARY_BLUE = 'rgb(0,172,238)';
const ACCENT_PINK = 'rgb(218,65,128)';
const CORPORATE_GOLD = 'rgb(245,158,11)';

/* ------------------------------------------------------------------ */
/* SUBSCRIPTION PLANS                                                  */
/* ------------------------------------------------------------------ */
export const PLANS: SubscriptionPlan[] = [
  {
    id: 'daily',
    name: 'Daily',
    price: 'K10',
    duration: 'day',
    features: [
      'Access to today’s edition',
      'Digital archive (7 days)',
      'Basic support',
    ],
    isRecommended: false,
  },
  {
    id: 'weekly',
    name: 'Weekly',
    price: 'K70',
    duration: 'week',
    features: [
      '7 consecutive daily editions',
      'Digital archive (30 days)',
      'Priority email support',
    ],
    isRecommended: false,
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: 'K280',
    duration: 'month',
    features: [
      'Unlimited daily editions',
      'Full digital archive',
      'Priority email & chat support',
    ],
    isRecommended: true,
  },
  {
    id: 'Quaterly',
    name: 'Quaterly',
    price: 'K840',
    duration: 'month',
    features: [
      'Unlimited daily editions',
      'Full digital archive',
      'Priority email & chat support',
    ],
    isRecommended: false,
  },
  {
    id: 'annualy',
    name: 'Annualy',
    price: 'K3360',
    duration: 'month',
    features: [
      'Unlimited daily editions',
      'Full digital archive',
      'Priority email & chat support',
    ],
    isRecommended: false,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    price: 'Custom',
    duration: 'month',
    features: [
      '10–50+ staff readers',
      'Centralized billing',
      'Usage analytics',
      'Dedicated account manager',
      '24/7 priority support',
    ],
    isRecommended: false,
    isCorporate: true,
  },
];

/* ------------------------------------------------------------------ */
/* PLANS VIEW                                                         */
/* ------------------------------------------------------------------ */
interface PlansViewProps {
  onSelect: (plan: SubscriptionPlan) => void;
  onBack: () => void;
}

export const PlansView: React.FC<PlansViewProps> = ({ onSelect, onBack }) => {
  const personalPlans = PLANS.filter(p => !p.isCorporate);
  const corporatePlan = PLANS.find(p => p.isCorporate);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[rgb(0,172,238)]/10 to-white px-6 py-16">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Back */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 transition"
        >
          <ArrowLeft size={18} /> Back
        </button>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900">
            Choose Your Reading Access
          </h1>
          <p className="text-slate-600 text-lg">
            Flexible plans for individuals and organizations.
          </p>
        </div>

        {/* Personal Plans */}
        <section className="space-y-8">
          <h2 className="text-2xl font-black text-center text-slate-900">
            Personal Plans
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {personalPlans.map(plan => (
              <div
                key={plan.id}
                onClick={() => onSelect(plan)}
                className={`
                  relative bg-white rounded-3xl p-8 cursor-pointer
                  border transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl
                  ${plan.isRecommended
                    ? 'border-pink-500 shadow-lg scale-[1.03]'
                    : 'border-[rgb(0,172,238)]'}
                `}
              >
                {plan.isRecommended && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2
                    bg-pink-500 text-white text-xs font-black px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                )}

                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-xl font-black">{plan.name}</h3>
                    <p className="mt-3 text-4xl font-extrabold">
                      {plan.price}
                    </p>
                    <p className="text-sm text-slate-500">
                      per {plan.duration}
                    </p>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex gap-3">
                        <Check size={16} className="text-pink-500 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Corporate */}
        {corporatePlan && (
          <section className="bg-[rgb(0,172,238)]/10 border border-[rgb(0,172,238)] rounded-[2.5rem] p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-5">
                <div className="flex items-center gap-3 text-amber-600 font-black">
                  <Building /> Corporate Access
                </div>

                <h2 className="text-3xl font-extrabold text-slate-900">
                  Built for Teams & Organizations
                </h2>

                <p className="text-slate-700">
                  Manage multiple readers with centralized billing, analytics,
                  and enterprise-grade support.
                </p>

                <ul className="space-y-3 text-sm text-slate-700">
                  {corporatePlan.features.map((f, i) => (
                    <li key={i} className="flex gap-3">
                      <Check size={16} className="text-amber-500 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center space-y-6">
                <p className="text-4xl font-extrabold text-slate-900">
                  Custom Pricing
                </p>
                <p className="text-slate-600">
                  Tailored to your organization’s needs
                </p>

                <button
                  onClick={() => onSelect(corporatePlan)}
                  className="px-10 py-4 rounded-xl bg-amber-500
                    text-white font-black hover:bg-amber-600 transition"
                >
                  Request a Quote
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Trust */}
        <div className="text-center text-sm text-slate-500 space-y-2">
          <p>Cancel anytime • Secure payments • Instant access</p>
          <p className="font-medium">
            Trusted by readers across Zambia
          </p>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* CORPORATE ACCOUNT FORM                                              */
/* ------------------------------------------------------------------ */
interface CorporateAccountFormProps {
  onSubmit: (data: CorporateFormData) => void;
}

export const CorporateAccountForm: React.FC<CorporateAccountFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<CorporateFormData>({
    companyName: '',
    companyEmail: '',
    contactPerson: '',
    phoneNumber: '',
    estimatedReaders: 10,
    companySize: '10-50',
    additionalNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-[rgb(0,172,238)]/10 flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full bg-white rounded-[2.5rem] p-10 shadow-xl border border-[rgb(0,172,238)]">
        <div className="text-center mb-10">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: `${CORPORATE_GOLD}20`, color: CORPORATE_GOLD }}
          >
            <Building size={40} />
          </div>
          <h2 className="text-2xl font-black">Corporate Account Setup</h2>
          <p className="text-slate-500 mt-2">
            Tell us about your organization
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full px-4 py-4 border border-[rgb(0,172,238)] rounded-xl" placeholder="Company Name" required />
          <input className="w-full px-4 py-4 border border-[rgb(0,172,238)] rounded-xl" placeholder="Company Email" required />
          <input className="w-full px-4 py-4 border border-[rgb(0,172,238)] rounded-xl" placeholder="Contact Person" required />
          <input className="w-full px-4 py-4 border border-[rgb(0,172,238)] rounded-xl" placeholder="Phone Number" required />

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-amber-500
              text-white font-black hover:bg-amber-600 transition"
          >
            Request Custom Quote
          </button>
        </form>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* PAYMENT STEP                                                        */
/* ------------------------------------------------------------------ */
interface PaymentStepProps {
  selectedPlan: SubscriptionPlan | null;
  handlePaymentSuccess: () => void;
  navigate: (path: string) => void;
}

type MobileProvider = 'airtel' | 'mtn' | 'zamtel' | 'kazang' | '';

export const PaymentStep: React.FC<PaymentStepProps> = ({
  selectedPlan,
  handlePaymentSuccess,
  navigate,
}) => {
  const [paymentMode, setPaymentMode] = useState<'bank' | 'mobile' | 'card' | null>(null);
  const [provider, setProvider] = useState<MobileProvider>('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (paymentMode === 'mobile' && mobileNumber && provider) {
      timer = setTimeout(() => setShowSuccessPopup(true), 20000);
    }
    return () => clearTimeout(timer);
  }, [paymentMode, mobileNumber, provider]);

  return (
    <div className="max-w-md mx-auto py-20 px-6 bg-white shadow-lg rounded-3xl relative border border-slate-100">
      <h2 className="text-2xl font-black mb-4">Secure Payment</h2>
      <p className="text-slate-600 mb-8">
        You are subscribing to the <span className="font-bold text-slate-900">{selectedPlan?.name}</span> plan.
      </p>

      {/* Payment Method Selectors */}
      <div className="flex flex-col space-y-3 mb-8">
        <button
          onClick={() => { setPaymentMode('bank'); setProvider(''); }}
          className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all ${
            paymentMode === 'bank' 
              ? 'border-[rgb(0,172,238)] bg-[rgb(0,172,238)]/5' 
              : 'border-slate-100 hover:border-slate-200'
          }`}
        >
          <div className={`p-2 rounded-lg ${paymentMode === 'bank' ? 'bg-[rgb(0,172,238)] text-white' : 'bg-slate-100 text-slate-500'}`}>
            <Landmark size={20} />
          </div>
          <span className="font-bold">Bank Transfer</span>
        </button>

        <button
          onClick={() => setPaymentMode('mobile')}
          className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all ${
            paymentMode === 'mobile' 
              ? 'border-[rgb(0,172,238)] bg-[rgb(0,172,238)]/5' 
              : 'border-slate-100 hover:border-slate-200'
          }`}
        >
          <div className={`p-2 rounded-lg ${paymentMode === 'mobile' ? 'bg-[rgb(0,172,238)] text-white' : 'bg-slate-100 text-slate-500'}`}>
            <Smartphone size={20} />
          </div>
          <span className="font-bold">Mobile Money</span>
        </button>

        <button
          onClick={() => { setPaymentMode('card'); setProvider(''); }}
          className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 transition-all ${
            paymentMode === 'card' 
              ? 'border-[rgb(0,172,238)] bg-[rgb(0,172,238)]/5' 
              : 'border-slate-100 hover:border-slate-200'
          }`}
        >
          <div className={`p-2 rounded-lg ${paymentMode === 'card' ? 'bg-[rgb(0,172,238)] text-white' : 'bg-slate-100 text-slate-500'}`}>
            <CreditCard size={20} />
          </div>
          <span className="font-bold">Debit/Credit Card</span>
        </button>
      </div>

      {/* Mobile Money Details */}
      {paymentMode === 'mobile' && (
        <div className="space-y-4 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
              Select Provider
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as MobileProvider)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)] outline-none bg-white font-medium"
            >
              <option value="" disabled>Choose provider...</option>
              <option value="airtel">Airtel Money</option>
              <option value="mtn">MTN MoMo</option>
              <option value="zamtel">Zamtel Kwacha</option>
              <option value="kazang">Kazang</option>
            </select>
          </div>

          {provider && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
                {provider} Phone Number
              </label>
              <input
                type="tel"
                placeholder="e.g. 097xxxxxxx"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)] outline-none bg-white"
              />
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                A payment prompt will be sent to this device. Please enter your PIN when prompted.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <button
          onClick={handlePaymentSuccess}
          disabled={paymentMode === 'mobile' && (!provider || !mobileNumber)}
          className={`w-full py-4 rounded-2xl text-white font-black transition-all shadow-lg ${
            paymentMode === 'mobile' && (!provider || !mobileNumber)
              ? 'bg-slate-300 cursor-not-allowed shadow-none'
              : 'bg-[rgb(0,172,238)] hover:bg-[rgb(0,150,210)] shadow-[rgb(0,172,238)]/20'
          }`}
        >
          Complete Payment
        </button>
        
        <button
          onClick={() =>
            navigate(selectedPlan?.isCorporate ? '/subscribe/corporate' : '/subscribe/plans')
          }
          className="w-full py-3 text-slate-500 font-bold hover:text-slate-800 transition"
        >
          Cancel
        </button>
      </div>

      {/* Success Modal */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-6">
          <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl text-center max-w-sm w-full border border-slate-100">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
               <Check size={40} strokeWidth={3} />
            </div>
            <h3 className="text-2xl font-black mb-2 text-slate-900">Payment Received!</h3>
            <p className="text-slate-600 mb-8">
              Your {provider.toUpperCase()} transaction was successful. You now have full access.
            </p>
            <button
              onClick={() => setShowSuccessPopup(false)}
              className="w-full px-6 py-4 bg-slate-900 text-white rounded-2xl hover:bg-black transition font-black"
            >
              Start Reading
            </button>
          </div>
        </div>
      )}
    </div>
  );
};