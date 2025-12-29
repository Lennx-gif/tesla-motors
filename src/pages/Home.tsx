import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import BalanceCard from '../components/BalanceCard';
import QuickActionButton from '../components/QuickActionButton';
import SkeletonCard from '../components/SkeletonCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  ArrowUpRight, 
  Eye, 
  Download, 
  Users, 
  Settings,
  RefreshCw
} from 'lucide-react';
import type { UserBalances } from '../types';

/**
 * Dashboard home page component
 * Displays user balance information, verification status, and quick actions
 * Requirements: 5.1, 5.2, 5.3, 5.5
 */
const Home: React.FC = () => {
  const { state: authState, updateUser } = useAuth();
  const { user } = authState;
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate real-time balance updates (Requirement 5.4)
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      // Simulate small balance fluctuations for demonstration
      const updatedBalances: UserBalances = {
        ...user.balances,
        netEarnings: user.balances.netEarnings + (Math.random() - 0.5) * 10,
      };

      updateUser({
        ...user,
        balances: updatedBalances,
      });
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [user, updateUser]);

  // Handle balance refresh
  const handleRefreshBalances = async () => {
    setIsRefreshing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      if (user) {
        // Simulate updated balances from API
        const updatedBalances: UserBalances = {
          whatsapp: user.balances.whatsapp + Math.random() * 100,
          deposit: user.balances.deposit + Math.random() * 50,
          cashback: user.balances.cashback + Math.random() * 25,
          account: user.balances.account + Math.random() * 75,
          netEarnings: user.balances.netEarnings + Math.random() * 200,
        };

        updateUser({
          ...user,
          balances: updatedBalances,
        });
      }
      setIsRefreshing(false);
    }, 1500);
  };

  // Quick action handlers
  const handleCashout = () => {
    navigate('/cashout');
  };

  const handleViewDetails = () => {
    navigate('/profile');
  };

  const handleDeposit = () => {
    navigate('/deposit');
  };

  const handleManageUsers = () => {
    navigate('/users');
  };

  const handleDownloadApp = () => {
    navigate('/download');
  };

  const handleSettings = () => {
    navigate('/profile');
  };

  if (!user) {
    return (
      <div className="space-y-8 p-6">
        <div className="tesla-card bg-tesla-hero p-6">
          <div className="h-8 bg-tesla-gray-700 rounded w-1/3 mb-2 animate-pulse"></div>
          <div className="h-5 bg-tesla-gray-600 rounded w-1/2 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <SkeletonCard className="h-32" />
          <SkeletonCard className="h-32" />
          <SkeletonCard className="h-32" />
          <SkeletonCard className="h-32" />
          <SkeletonCard className="h-32" />
        </div>
        <div className="space-y-6">
          <div className="h-8 bg-tesla-gray-700 rounded w-1/4 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard className="h-40" />
            <SkeletonCard className="h-40" />
            <SkeletonCard className="h-40" />
          </div>
        </div>
        <div className="tesla-card bg-tesla-hero p-6">
          <div className="h-8 bg-tesla-gray-700 rounded w-1/3 mb-4 animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-24 bg-tesla-gray-700 rounded animate-pulse"></div>
            <div className="h-24 bg-tesla-gray-700 rounded animate-pulse"></div>
            <div className="h-24 bg-tesla-gray-700 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="tesla-card bg-tesla-hero p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 font-tesla">
              Welcome back, {user.name}!
            </h1>
            <p className="text-tesla-gray-300">
              Here's your Tesla Dashboard overview
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {user.isVerified && (
              <span className="tesla-badge tesla-badge-success">
                ✓ Verified Account
              </span>
            )}
            <button
              onClick={handleRefreshBalances}
              disabled={isRefreshing}
              className="tesla-btn tesla-btn-primary disabled:opacity-50 flex items-center gap-2"
            >
              {isRefreshing ? <LoadingSpinner /> : <RefreshCw className="w-4 h-4" />}
              <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Balance Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <BalanceCard
          title="WhatsApp Balance"
          amount={user.balances.whatsapp}
          type="whatsapp"
          isVerified={user.isVerified}
        />
        <BalanceCard
          title="Deposit Balance"
          amount={user.balances.deposit}
          type="deposit"
        />
        <BalanceCard
          title="Cashback Balance"
          amount={user.balances.cashback}
          type="cashback"
        />
        <BalanceCard
          title="Account Balance"
          amount={user.balances.account}
          type="account"
        />
        <BalanceCard
          title="Net Earnings"
          amount={user.balances.netEarnings}
          type="netEarnings"
        />
      </div>

      {/* Quick Actions Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white font-tesla">Quick Actions</h2>
          <p className="text-tesla-gray-400">Frequently used features</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Primary Actions */}
          <QuickActionButton
            title="Cashout"
            description="Withdraw your earnings to your bank account or preferred payment method"
            icon={ArrowUpRight}
            onClick={handleCashout}
            variant="primary"
          />
          
          <QuickActionButton
            title="View Details"
            description="View detailed transaction history and account information"
            icon={Eye}
            onClick={handleViewDetails}
            variant="secondary"
          />

          <QuickActionButton
            title="Make Deposit"
            description="Add funds to your account for trading and investments"
            icon={Download}
            onClick={handleDeposit}
            variant="success"
          />

          {/* Secondary Actions */}
          <QuickActionButton
            title="Manage Users"
            description="View and manage user accounts and permissions"
            icon={Users}
            onClick={handleManageUsers}
            variant="secondary"
          />

          <QuickActionButton
            title="Download App"
            description="Get the Tesla mobile app for on-the-go access"
            icon={Download}
            onClick={handleDownloadApp}
            variant="warning"
          />

          <QuickActionButton
            title="Account Settings"
            description="Update your profile, security settings, and preferences"
            icon={Settings}
            onClick={handleSettings}
            variant="secondary"
          />
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="tesla-card bg-tesla-hero p-6">
        <h3 className="text-xl font-bold text-white mb-4 font-tesla">Account Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-green-400 font-tesla">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(
                user.balances.whatsapp + 
                user.balances.deposit + 
                user.balances.cashback + 
                user.balances.account
              )}
            </p>
            <p className="text-tesla-gray-300 text-sm mt-1">Total Balance</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-tesla-blue-400 font-tesla">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(user.balances.netEarnings)}
            </p>
            <p className="text-tesla-gray-300 text-sm mt-1">Net Earnings</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-400 font-tesla">
              {user.isVerified ? 'Verified' : 'Pending'}
            </p>
            <p className="text-tesla-gray-300 text-sm mt-1">Account Status</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;