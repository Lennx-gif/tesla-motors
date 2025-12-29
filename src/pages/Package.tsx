import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import { Package as PackageIcon } from 'lucide-react';

/**
 * Package management page
 * Requirements: 2.1, 2.5
 */
const Package: React.FC = () => {
  const breadcrumbs = [
    { label: 'Management', path: '/management' },
    { label: 'Package' }
  ];

  return (
    <PlaceholderPage
      title="Package Management"
      description="Manage packages, subscriptions, and service offerings"
      breadcrumbs={breadcrumbs}
      icon={<PackageIcon className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
    />
  );
};

export default Package;