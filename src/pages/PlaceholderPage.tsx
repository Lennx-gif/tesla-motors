import React from 'react';
import PageTemplate from '../components/PageTemplate';
import { Construction, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PlaceholderPageProps {
  title: string;
  description: string;
  breadcrumbs?: Array<{ label: string; path?: string }>;
  icon?: React.ReactNode;
}

/**
 * Reusable placeholder page component for sections under development
 * Requirements: 2.1, 2.5
 */
const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
  breadcrumbs = [],
  icon
}) => {
  const actions = (
    <Link
      to="/"
      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to Dashboard</span>
    </Link>
  );

  return (
    <PageTemplate
      title={title}
      description={description}
      breadcrumbs={breadcrumbs}
      actions={actions}
    >
      <div className="bg-gray-800 rounded-xl p-12 border border-gray-700 text-center">
        <div className="max-w-md mx-auto">
          {icon || <Construction className="w-16 h-16 text-gray-400 mx-auto mb-6" />}
          
          <h2 className="text-2xl font-bold text-white mb-4">
            Coming Soon
          </h2>
          
          <p className="text-gray-300 mb-6 leading-relaxed">
            This feature is currently under development. We're working hard to bring you 
            the best experience possible. Check back soon for updates!
          </p>
          
          <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
            <p className="text-sm text-gray-400">
              <strong className="text-white">Expected Features:</strong>
            </p>
            <ul className="text-sm text-gray-300 mt-2 space-y-1">
              <li>• Intuitive user interface</li>
              <li>• Real-time data updates</li>
              <li>• Advanced filtering and search</li>
              <li>• Export and reporting capabilities</li>
            </ul>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
};

export default PlaceholderPage;