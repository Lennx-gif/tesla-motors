import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import { ShieldCheck } from 'lucide-react';

/**
 * Verified Seller page
 * Requirements: 2.1, 2.5
 */
const VerifiedSeller: React.FC = () => {
  const breadcrumbs = [
    { label: 'System', path: '/system' },
    { label: 'Verified Seller' }
  ];

  return (
    <PlaceholderPage
      title="Verified Seller Program"
      description="Apply for verified seller status and manage seller privileges"
      breadcrumbs={breadcrumbs}
      icon={<ShieldCheck className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
    />
  );
};

export default VerifiedSeller;