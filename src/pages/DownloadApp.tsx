import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import { Download } from 'lucide-react';

/**
 * Download App page
 * Requirements: 2.1, 2.5
 */
const DownloadApp: React.FC = () => {
  const breadcrumbs = [
    { label: 'System', path: '/system' },
    { label: 'Download App' }
  ];

  return (
    <PlaceholderPage
      title="Download Tesla App"
      description="Get the Tesla mobile application for iOS and Android"
      breadcrumbs={breadcrumbs}
      icon={<Download className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
    />
  );
};

export default DownloadApp;