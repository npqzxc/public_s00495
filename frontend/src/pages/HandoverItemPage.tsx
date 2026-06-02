import { useState } from 'react';
import { useHandoverItems, useConfirmHandoverItem } from '../hooks/useApi';
import { Card } from '../components/Card';
import { DataTable, StatusBadge, RiskBadge } from '../components/DataTable';
import { Check, Filter } from 'lucide-react';
import { HandoverItem } from '../types';
import { formatDateTime } from '../utils';

export default function HandoverItemPage() {
  const [filters, setFilters] = useState({ status: '', riskLevel: '' });
  const { data: items, isLoading } = useHandoverItems(filters);
  const confirmMutation = useConfirmHandoverItem();

  const handleConfirm = async (id: number) => {
    if (confirm('确认此交接事项？')) {
      await confirmMutation.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">交接事项流转队列</h2>
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-4 pb-4 border-b">
          <Filter size={18} className="text-gray-400" />
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="">全部状态</option>
            <option value="pending">待处理</option>
            <option value="closed">已确认</option>
            <option value="overdue">超时</option>
          </select>
          <select
            value={filters.riskLevel}
            onChange={(e) => setFilters({ ...filters, riskLevel: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="">全部风险</option>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
            <option value="critical">紧急</option>
          </select>
        </div>

        <DataTable
          headers={[
            { key: 'title', label: '事项标题' },
            { key: 'riskLevel', label: '风险等级' },
            { key: 'deadline', label: '截止时间' },
            { key: 'status', label: '状态' },
            { key: 'updatedAt', label: '更新时间' },
            { key: 'actions', label: '操作', width: 'w-24' },
          ]}
          data={items || []}
          renderRow={(row: HandoverItem) => (
            <>
              <td className="px-4 py-3 text-sm">
                <div>
                  <p className="font-medium">{row.title}</p>
                  {row.description && (
                    <p className="text-gray-500 text-xs mt-1">{row.description}</p>
                  )}
                </div>
              </td>
              <td className="px-4 py-3 text-sm">
                <RiskBadge level={row.riskLevel} />
              </td>
              <td className="px-4 py-3 text-sm">
                {row.deadline ? formatDateTime(row.deadline) : '-'}
              </td>
              <td className="px-4 py-3 text-sm">
                <StatusBadge status={row.status} />
              </td>
              <td className="px-4 py-3 text-sm text-gray-500">
                {formatDateTime(row.updatedAt)}
              </td>
              <td className="px-4 py-3 text-sm">
                {row.status !== 'closed' && (
                  <button
                    onClick={() => handleConfirm(row.id)}
                    className="p-1 hover:bg-green-100 rounded"
                    title="确认"
                  >
                    <Check size={16} className="text-green-600" />
                  </button>
                )}
              </td>
            </>
          )}
        />
      </Card>
    </div>
  );
}
