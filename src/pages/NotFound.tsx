import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-tesla-dark flex flex-col items-center justify-center p-4 text-center">
      <div className="w-16 h-16 bg-tesla-primary rounded-lg flex items-center justify-center mb-6 shadow-tesla-lg">
        <span className="text-white font-bold text-2xl">404</span>
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-tesla">
        Page Not Found
      </h1>
      
      <p className="text-tesla-gray-300 max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <button
        onClick={() => navigate('/')}
        className="tesla-btn tesla-btn-primary flex items-center space-x-2"
      >
        <ArrowLeft size={18} />
        <span>Back to Dashboard</span>
      </button>
    </div>
  );
};

export default NotFound;
