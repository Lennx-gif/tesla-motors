import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import { CheckCircle } from 'lucide-react';

/**
 * Clearance page
 * Requirements: 2.1, 2.5
 */
const Clearance: React.FC = () => {
  const breadcrumbs = [
    { label: 'System', path: '/system' },
    { label: 'Clearance' }
  ];

  return (
    <PlaceholderPage
      title="Clearance Center"
      description="Manage clearance items, special offers, and discounted products"
      breadcrumbs={breadcrumbs}
      icon={<CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
    />
  );
};

export default Clearance;