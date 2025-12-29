import React from 'react';

interface SkeletonCardProps {
  className?: string;
}

const SkeletonCard: React.FC<SkeletonCardProps> = ({ className }) => {
  return (
    <div
      className={`
        relative overflow-hidden
        rounded-xl bg-tesla-gray-800
        p-6 shadow-tesla-lg
        before:absolute before:inset-0
        before:-translate-x-full
        before:animate-[shimmer_1.5s_infinite]
        before:bg-gradient-to-r
        before:from-transparent before:via-tesla-gray-700 before:to-transparent
        ${className}
      `}
    >
      <div className="space-y-3">
        <div className="h-4 bg-tesla-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-tesla-gray-700 rounded"></div>
        <div className="h-4 bg-tesla-gray-700 rounded w-1/2"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
