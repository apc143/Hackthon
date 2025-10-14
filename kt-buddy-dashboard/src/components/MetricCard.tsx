import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: string;
    type: 'increase' | 'decrease';
  };
  icon?: LucideIcon;
  className?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  change, 
  icon: Icon,
  className = '' 
}) => {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        {Icon && <Icon size={16} className="text-gray-400" />}
      </div>
      
      <div className="flex items-end justify-between">
        <div className="flex items-baseline">
          <span className="text-2xl font-semibold text-gray-900">{value}</span>
        </div>
        
        {change && (
          <div className={`flex items-center text-sm font-medium ${
            change.type === 'increase' 
              ? 'text-green-600' 
              : 'text-red-600'
          }`}>
            <span className={`inline-block w-0 h-0 border-l-4 border-r-4 border-transparent mr-1 ${
              change.type === 'increase'
                ? 'border-b-4 border-b-green-600'
                : 'border-t-4 border-t-red-600'
            }`}></span>
            {change.value}
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;