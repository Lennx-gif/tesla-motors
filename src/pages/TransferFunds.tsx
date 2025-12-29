import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import { ArrowLeftRight } from 'lucide-react';

/**
 * Transfer Funds page
 * Requirements: 2.1, 2.5
 */
const TransferFunds: React.FC = () => {
  const breadcrumbs = [
    { label: 'Account', path: '/account' },
    { label: 'Transfer Funds' }
  ];

  return (
    <PlaceholderPage
      title="Transfer Funds"
      description="Transfer money between accounts and to other users"
      breadcrumbs={breadcrumbs}
      icon={<ArrowLeftRight className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
    />
  );
};

export default TransferFunds;