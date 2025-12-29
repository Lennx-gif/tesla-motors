import React, { useState } from 'react';
import PageTemplate from '../components/PageTemplate';
import { useAuth } from '../hooks/useAuth';
import { Banknote, ArrowUpRight, AlertCircle } from 'lucide-react';

/**
 * Cashout page component for withdrawing funds from user account
 * Requirements: 2.1, 2.5
 */
const Cashout: React.FC = () => {
  const { state: authState } = useAuth();
  const { user } = authState;
  const [amount, setAmount] = useState('');
  const [withdrawalMethod, setWithdrawalMethod] = useState('bank');

  const handleCashout = () => {
    // TODO: Implement cashout functionality
    console.log('Cashout:', { amount, withdrawalMethod });
  };

  const breadcrumbs = [
    { label: 'Cashout' }
  ];

  const totalAvailable = user ? 
    user.balances.whatsapp + user.balances.deposit + user.balances.cashback + user.balances.account 
    : 0;

  const actions = (
    <button
      onClick={handleCashout}
      disabled={!amount || parseFloat(amount) > totalAvailable}
      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors disabled:opacity-50"
    >
      <ArrowUpRight className="w-4 h-4" />
      <span>Withdraw</span>
    </button>
  );

  return (
    <PageTemplate
      title="Cashout Funds"
      description="Withdraw your earnings to your preferred payment method"
      breadcrumbs={breadcrumbs}
      actions={actions}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Withdrawal Form */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-6">Withdrawal Details</h2>
          
          <div className="space-y-6">
            {/* Available Balance */}
            <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Available Balance</span>
                <span className="text-2xl font-bold text-green-400">
                  ${totalAvailable.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Withdrawal Amount (USD)
              </label>
              <div className="relative">
                <Banknote className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  max={totalAvailable}
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              {amount && parseFloat(amount) > totalAvailable && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  Amount exceeds available balance
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Withdrawal Method
              </label>
              <select
                value={withdrawalMethod}
                onChange={(e) => setWithdrawalMethod(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="bank">Bank Transfer</option>
                <option value="paypal">PayPal</option>
                <option value="crypto">Cryptocurrency</option>
                <option value="check">Check</option>
              </select>
            </div>
          </div>
        </div>

        {/* Balance Breakdown */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-6">Balance Breakdown</h2>
          
          {user && (
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">WhatsApp Balance</span>
                <span className="font-semibold text-white">
                  ${user.balances.whatsapp.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Deposit Balance</span>
                <span className="font-semibold text-white">
                  ${user.balances.deposit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Cashback Balance</span>
                <span className="font-semibold text-white">
                  ${user.balances.cashback.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
                <span className="text-gray-300">Account Balance</span>
                <span className="font-semibold text-white">
                  ${user.balances.account.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTemplate>
  );
};

export default Cashout;