import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import { Heart } from 'lucide-react';

/**
 * Favour page
 * Requirements: 2.1, 2.5
 */
const Favour: React.FC = () => {
  const breadcrumbs = [
    { label: 'Account', path: '/account' },
    { label: 'Favour' }
  ];

  return (
    <PlaceholderPage
      title="Favour System"
      description="Manage favours, rewards, and loyalty programs"
      breadcrumbs={breadcrumbs}
      icon={<Heart className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
    />
  );
};

export default Favour;