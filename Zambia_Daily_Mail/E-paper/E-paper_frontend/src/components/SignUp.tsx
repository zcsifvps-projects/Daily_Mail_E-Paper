import React, { useState } from 'react';
import { Mail, Lock, User as UserIcon, Phone, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COLORS } from './constants'; 
interface SignUpProps {
  onBack: () => void;
  onSignUp: () => void;
  onSignInClick: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onBack, onSignUp, onSignInClick }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  // Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) return alert('Please agree to the terms and privacy policy.');
    if (password !== confirmPassword) return alert('Passwords do not match.');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignUp();
      navigate('/signin');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center px-4 py-12 antialiased font-sans">
      <div className="w-full max-w-[480px] space-y-4">
        
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors font-medium text-sm ml-2"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Card */}
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 p-8 md:p-10 relative">
          <header className="text-center mb-6">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create Your Account</h1>
            <p className="text-slate-500 text-sm mt-2 font-medium">
              Start Reading now.
            </p>
          </header>
          {/* Google Sign Up */}
          <button className="w-full flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-sm font-semibold text-slate-700 mb-6">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="w-full px-5 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm"
              />
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
              className="w-full px-5 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm"
              />
            </div>

            {/* Email - Tinted Background */}
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="testmail@gmail.com"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#EBF2FA] border-transparent focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm"
              />
            </div>

            {/* Password Row */}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full px-5 py-3.5 rounded-2xl bg-[#EBF2FA] border-transparent focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm"
              />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Retype Password"
                className="w-full px-5 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-sm"
              />
            </div>

            {/* Terms Checkbox */}
            <label className="flex items-center gap-3 px-1 cursor-pointer group mt-2">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-blue-500 focus:ring-blue-200 transition-all cursor-pointer"
              />
              <span className="text-xs font-semibold text-slate-600">
                I agree to the <span className="text-sky-500">Terms & Privacy</span>
              </span>
            </label>

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[56px] rounded-2xl text-white font-bold shadow-lg shadow-blue-200/50 transition-all active:scale-[0.98] flex items-center justify-center mt-4"
              style={{ backgroundColor: COLORS.primary }}
            >
              {loading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Toggle to Sign In */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Already have an account?{' '}
              <button 
                onClick={onSignInClick}
                className="font-bold hover:underline"
                style={{ color: COLORS.primary }}
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SignUp;