import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

// --- Components ---
import EHomepage from './components/EHomepage';
import ReaderView from './components/ReaderView';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import {
  PlansView,
  CorporateAccountForm,
  PaymentStep,
} from './components/SubscriptionModal';
import EpaperUserDashboard from './components/dashboard/EpaperUserDashboard';

// --- Types ---
import type { SubscriptionPlan, PaperEdition } from '../types';
import type { UserData, UserSubscription } from './components/dashboard/UserDashboardTypes';

function AppRoutes() {
  const navigate = useNavigate();

  const [user, setUser] = useState<UserData | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [currentPaper, setCurrentPaper] = useState<PaperEdition | null>(null);

  // Updated to match UserSubscription interface from UserDashboardTypes.ts
  const mockSubscription: UserSubscription = {
    plan: 'Premium',
    isCorporate: false, // Fixed ts(2741)
    purchasedAt: '2025-12-01',
    expiresAt: '2026-12-01',
    expiresInDays: 326, 
    duration: '12 months',
    status: 'active',
    autoRenew: true,
    paymentMethod: 'Mobile Money',
    nextBillingDate: '2026-12-01',
  };

  const handleReadClick = (paper: PaperEdition) => {
    setCurrentPaper(paper);
    navigate('/reader');
  };

  const handleSignInSuccess = () => {
    setUser({
      name: 'Demo User',
      firstName: 'Demo',
      lastName: 'User',
      email: 'demo@mail.com',
      phone: '0970000000',
      subscription: mockSubscription,
    });
    navigate('/dashboard');
  };

  const handlePaymentSuccess = () => {
    alert('Payment successful!');
    navigate('/dashboard');
  };

  const handlePlanSelect = (plan: SubscriptionPlan) => {
    setSelectedPlan(plan);
    if (plan.isCorporate) {
      navigate('/subscribe/corporate');
    } else {
      navigate('/subscribe/payment');
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" /> : <Navigate to="/signin" />}
      />

      <Route
        path="/signin"
        element={
          user ? (
            <Navigate to="/dashboard" />
          ) : (
            <SignIn
              onBack={() => navigate('/')}
              onSignIn={handleSignInSuccess}
              onSubscribeClick={() => navigate('/subscribe/plans')}
              onSignUpClick={() => navigate('/signup')}
            />
          )
        }
      />

      <Route
        path="/signup"
        element={
          <SignUp
            onBack={() => navigate(-1)}
            onSignUp={() => navigate('/signin')}
            onSignInClick={() => navigate('/signin')}
          />
        }
      />

      <Route
        path="/dashboard"
        element={
          user ? (
            <EpaperUserDashboard
              user={user}
              onOpenEpaper={(id) => console.log('Open epaper', id)}
              onBrowseCatalog={() => navigate('/home')}
              onSubscribeClick={() => navigate('/subscribe/plans')}
            />
          ) : (
            <Navigate to="/signin" />
          )
        }
      />

      <Route
        path="/home"
        element={<EHomepage onReadClick={handleReadClick} />}
      />

      <Route
        path="/reader"
        element={
          currentPaper ? (
            <ReaderView
              paper={currentPaper}
              onExit={() => navigate('/home')}
            />
          ) : (
            <Navigate to="/home" />
          )
        }
      />

      <Route
        path="/subscribe/plans"
        element={
          <PlansView
            onSelect={handlePlanSelect}
            onBack={() => navigate(-1)}
          />
        }
      />

      <Route
        path="/subscribe/corporate"
        element={
          <CorporateAccountForm
            onSubmit={(data) => {
              console.log('Corporate Data:', data);
              navigate('/subscribe/payment');
            }}
          />
        }
      />

      <Route
        path="/subscribe/payment"
        element={
          <PaymentStep
            selectedPlan={selectedPlan}
            handlePaymentSuccess={handlePaymentSuccess}
            navigate={navigate}
          />
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <div className="bg-texture min-h-screen w-full">
        <AppRoutes />
      </div>
    </Router>
  );
}