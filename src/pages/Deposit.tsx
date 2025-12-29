import React, { useState } from 'react';
import PageTemplate from '../components/PageTemplate';
import { CreditCard, DollarSign, Plus } from 'lucide-react';

/**
 * Deposit page component for adding funds to user account
 * Requirements: 2.1, 2.5
 */
const Deposit: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleDeposit = () => {
    // TODO: Implement deposit functionality
    console.log('Deposit:', { amount, paymentMethod });
  };

  const breadcrumbs = [
    { label: 'Deposit' }
  ];

  const actions = (
    <button
      onClick={handleDeposit}
      disabled={!amount}
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors disabled:opacity-50"
    >
      <Plus className="w-4 h-4" />
      <span>Add Funds</span>
    </button>
  );

  return (
    <PageTemplate
      title="Deposit Funds"
      description="Add money to your Tesla account for trading and investments"
      breadcrumbs={breadcrumbs}
      actions={actions}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Deposit Form */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-6">Deposit Amount</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Amount (USD)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Payment Method
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="card">Credit/Debit Card</option>
                <option value="bank">Bank Transfer</option>
                <option value="crypto">Cryptocurrency</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quick Amounts */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-6">Quick Amounts</h2>
          
          <div className="grid grid-cols-2 gap-4">
            {[50, 100, 250, 500, 1000, 2500].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className="bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-lg transition-colors border border-gray-600 hover:border-green-500"
              >
                <CreditCard className="w-6 h-6 mx-auto mb-2 text-green-400" />
                <span className="font-semibold">${quickAmount}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageTemplate>
  );
};

export default Deposit;