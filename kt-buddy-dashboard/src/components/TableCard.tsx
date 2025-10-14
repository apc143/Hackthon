import React from 'react';
import { MoreHorizontal } from 'lucide-react';

interface TableCardProps {
  title: string;
  subtitle?: string;
  headers: string[];
  data: any[];
  className?: string;
  showActions?: boolean;
  actionLabel?: string;
  onActionClick?: (item: any) => void;
}

const TableCard: React.FC<TableCardProps> = ({
  title,
  subtitle,
  headers,
  data,
  className = '',
  showActions = false,
  actionLabel = 'See All',
  onActionClick
}) => {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        
        {showActions && (
          <button 
            className="text-sm text-purple-600 hover:text-purple-700 font-medium"
            onClick={() => onActionClick && onActionClick(data)}
          >
            {actionLabel}
          </button>
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              {headers.map((header, index) => (
                <th 
                  key={index}
                  className="text-left py-3 px-6 text-sm font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
              <th className="py-3 px-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50">
                {Object.values(row).map((cell: any, cellIndex) => (
                  <td key={cellIndex} className="py-4 px-6 text-sm">
                    {typeof cell === 'object' && cell.type ? (
                      <div className="flex items-center">
                        {cell.type === 'avatar' && (
                          <>
                            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                              <span className="text-white text-xs font-medium">
                                {cell.name.charAt(0)}
                              </span>
                            </div>
                            <span className="text-gray-900">{cell.name}</span>
                          </>
                        )}
                        {cell.type === 'badge' && (
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            cell.variant === 'success' ? 'bg-green-100 text-green-800' :
                            cell.variant === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                            cell.variant === 'danger' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {cell.text}
                          </span>
                        )}
                        {cell.type === 'progress' && (
                          <div className="w-full">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-900">{cell.value}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${cell.value}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-900">{cell}</span>
                    )}
                  </td>
                ))}
                <td className="py-4 px-6 text-right">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreHorizontal size={16} className="text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableCard;