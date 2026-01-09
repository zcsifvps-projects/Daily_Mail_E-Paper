import React, { useState } from 'react';
import { Mail, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COLORS } from './constants'; 

interface SignInProps {
  onBack: () => void;
  onSignIn: () => void;
  onSignUpClick: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onBack, onSignIn, onSignUpClick }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignIn();
      navigate('/dashboard'); 
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center px-4 antialiased font-sans">
      <div className="w-full max-w-[440px] space-y-4">
        
        
        

        {/* Main Card */}
        <div className="bg-white rounded-[10px] shadow-sm border border-slate-100 p-8 md:p-10">
          
          <header className="text-center mb-8">
            
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Sign in</h1>
            <p className="text-slate-500 text-sm mt-2 font-medium">
              Access the latest News
            </p>
          </header>

          {/* Google Sign In - Styled like the image */}
          <button className="w-full flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-sm font-semibold text-slate-700 mb-6">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          <form onSubmit={handleSignIn} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700 ml-1">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="testmail@gmail.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#EBF2FA] border-transparent focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-slate-800"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700 ml-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full px-5 py-4 rounded-2xl bg-[#EBF2FA] border-transparent focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 transition-all outline-none text-slate-800"
              />
              <div className="flex justify-end">
                <button 
                  type="button"
                  className="text-sm font-bold hover:underline"
                  style={{ color: COLORS.primary }}
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[56px] rounded-2xl text-white font-bold shadow-lg shadow-blue-200/50 transition-all active:scale-[0.98] flex items-center justify-center mt-6"
              style={{ backgroundColor: COLORS.primary }}
            >
              {loading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                'Continue'
              )}
            </button>
          </form>

          {/* Toggle to Sign Up */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Don't have an account?{' '}
              <button 
                onClick={onSignUpClick}
                className="font-bold hover:underline"
                style={{ color: COLORS.primary }}
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;