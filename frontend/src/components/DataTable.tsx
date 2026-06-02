import { ReactNode, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface DataTableProps {
  headers: { key: string; label: string; width?: string }[];
  data: Record<string, any>[];
  renderRow: (row: Record<string, any>, index: number) => ReactNode;
  expandable?: boolean;
  renderExpanded?: (row: Record<string, any>) => ReactNode;
}

export function DataTable({ headers, data, renderRow, expandable, renderExpanded }: DataTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (index: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRows(newExpanded);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {expandable && <th className="w-10 px-3 py-3"></th>}
            {headers.map((h) => (
              <th
                key={h.key}
                className={`px-4 py-3 text-left text-sm font-medium text-gray-600 ${h.width || ''}`}
              >
                {h.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <>
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                {expandable && (
                  <td className="px-3 py-3">
                    <button
                      onClick={() => toggleRow(index)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      {expandedRows.has(index) ? (
                        <ChevronDown size={16} />
                      ) : (
                        <ChevronRight size={16} />
                      )}
                    </button>
                  </td>
                )}
                {renderRow(row, index)}
              </tr>
              {expandable && expandedRows.has(index) && renderExpanded && (
                <tr key={`${index}-expanded`} className="bg-gray-50">
                  <td colSpan={headers.length + 1} className="px-4 py-3">
                    {renderExpanded(row)}
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">暂无数据</div>
      )}
    </div>
  );
}

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusClasses: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    pending: 'bg-yellow-100 text-yellow-800',
    exception: 'bg-red-100 text-red-800',
    overdue: 'bg-red-200 text-red-900',
    closed: 'bg-gray-100 text-gray-800',
    review: 'bg-purple-100 text-purple-800',
  };

  const statusLabels: Record<string, string> = {
    active: '正常',
    inactive: '停用',
    pending: '待处理',
    exception: '异常',
    overdue: '超时',
    closed: '已关闭',
    review: '待复核',
  };

  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}
    >
      {statusLabels[status] || status}
    </span>
  );
}

interface RiskBadgeProps {
  level: string;
}

export function RiskBadge({ level }: RiskBadgeProps) {
  const levelClasses: Record<string, string> = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  };

  const levelLabels: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高',
    critical: '紧急',
  };

  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${levelClasses[level] || 'bg-gray-100 text-gray-800'}`}
    >
      {levelLabels[level] || level}
    </span>
  );
}
