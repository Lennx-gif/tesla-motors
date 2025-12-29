import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Wallet, 
  CreditCard, 
  PiggyBank 
} from 'lucide-react';

interface BalanceCardProps {
  title: string;
  amount: number;
  type: 'whatsapp' | 'deposit' | 'cashback' | 'account' | 'netEarnings';
  isVerified?: boolean;
  className?: string;
}

/**
 * Balance card component for displaying user financial information
 * Supports different balance types with appropriate styling and icons
 * Requirements: 5.1, 5.2, 5.3
 */
const BalanceCard: React.FC<BalanceCardProps> = ({ 
  title, 
  amount, 
  type, 
  isVerified = false,
  className = '' 
}) => {
  // Get icon based on balance type
  const getIcon = () => {
    switch (type) {
      case 'whatsapp':
        return <DollarSign className="w-6 h-6" />;
      case 'deposit':
        return <PiggyBank className="w-6 h-6" />;
      case 'cashback':
        return <TrendingUp className="w-6 h-6" />;
      case 'account':
        return <Wallet className="w-6 h-6" />;
      case 'netEarnings':
        return <CreditCard className="w-6 h-6" />;
      default:
        return <DollarSign className="w-6 h-6" />;
    }
  };

  // Get Tesla color scheme based on balance type
  const getColorScheme = () => {
    switch (type) {
      case 'whatsapp':
        return {
          gradient: 'bg-gradient-to-r from-green-500 to-green-600',
          cardBg: 'bg-tesla-card',
          text: 'text-white',
          icon: 'text-white',
          accent: 'text-green-400'
        };
      case 'deposit':
        return {
          gradient: 'bg-tesla-secondary',
          cardBg: 'bg-tesla-card',
          text: 'text-white',
          icon: 'text-white',
          accent: 'text-tesla-blue-400'
        };
      case 'cashback':
        return {
          gradient: 'bg-gradient-to-r from-purple-500 to-purple-600',
          cardBg: 'bg-tesla-card',
          text: 'text-white',
          icon: 'text-white',
          accent: 'text-purple-400'
        };
      case 'account':
        return {
          gradient: 'bg-gradient-to-r from-tesla-blue-500 to-tesla-blue-600',
          cardBg: 'bg-tesla-card',
          text: 'text-white',
          icon: 'text-white',
          accent: 'text-tesla-blue-400'
        };
      case 'netEarnings':
        return {
          gradient: 'bg-tesla-primary',
          cardBg: 'bg-tesla-card',
          text: 'text-white',
          icon: 'text-white',
          accent: 'text-tesla-red-400'
        };
      default:
        return {
          gradient: 'bg-tesla-card',
          cardBg: 'bg-tesla-card',
          text: 'text-white',
          icon: 'text-white',
          accent: 'text-tesla-gray-400'
        };
    }
  };

  const colors = getColorScheme();
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);

  return (
    <div className={`
      tesla-card
      hover:shadow-tesla-xl transition-all duration-300 ease-in-out
      transform hover:-translate-y-1
      ${className}
    `}>
      {/* Card Header with Tesla Gradient */}
      <div className={`
        ${colors.gradient}
        rounded-t-xl p-4 text-white
      `}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white bg-opacity-20 rounded-lg p-2">
              {getIcon()}
            </div>
            <div>
              <h3 className="font-semibold text-lg font-tesla">{title}</h3>
              {isVerified && type === 'whatsapp' && (
                <span className="tesla-badge tesla-badge-success">
                  ✓ Verified
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Card Body with Tesla styling */}
      <div className="p-6">
        <div className="text-center">
          <p className="text-3xl font-bold text-white mb-2 font-tesla">
            {formattedAmount}
          </p>
          <p className="text-sm text-tesla-gray-400">
            Current Balance
          </p>
        </div>

        {/* Additional Info for WhatsApp Balance */}
        {type === 'whatsapp' && (
          <div className="mt-4 pt-4 border-t border-tesla-gray-700">
            <div className="flex justify-between items-center text-sm">
              <span className="text-tesla-gray-400">Rank</span>
              <span className="font-semibold text-white font-tesla">Premium</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BalanceCard;