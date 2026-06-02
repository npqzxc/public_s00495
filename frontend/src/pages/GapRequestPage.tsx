import { useGapRequests, useGapRequestHistory } from '../hooks/useApi';
import { Card } from '../components/Card';
import { DataTable, StatusBadge } from '../components/DataTable';
import { GapRequest } from '../types';
import { formatDateTime } from '../utils';
import { useState } from 'react';
import { History, AlertTriangle } from 'lucide-react';

export default function GapRequestPage() {
  const [showHistory, setShowHistory] = useState(false);
  const { data: gaps, isLoading } = useGapRequests();
  const { data: history, isLoading: historyLoading } = useGapRequestHistory();

  if (isLoading || historyLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  const data = showHistory ? history : gaps;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">缺口申请管理</h2>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className={`flex items-center gap-2 px-4 py-2 rounded-md ${
            showHistory ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {showHistory ? <History size={18} /> : <AlertTriangle size={18} />}
          {showHistory ? '返回当前' : '查看历史'}
        </button>
      </div>

      <Card>
        <DataTable
          headers={[
            { key: 'name', label: '缺口名称' },
            { key: 'shiftTemplateId', label: '关联班次' },
            { key: 'note', label: '备注' },
            { key: 'status', label: '状态' },
            { key: 'updatedAt', label: '更新时间' },
          ]}
          data={data || []}
          renderRow={(row: GapRequest) => (
            <>
              <td className="px-4 py-3 text-sm font-medium">{row.name}</td>
              <td className="px-4 py-3 text-sm">{row.shiftTemplateId || '-'}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{row.note || '-'}</td>
              <td className="px-4 py-3 text-sm">
                <StatusBadge status={row.status} />
              </td>
              <td className="px-4 py-3 text-sm text-gray-500">
                {formatDateTime(row.updatedAt)}
              </td>
            </>
          )}
        />
      </Card>
    </div>
  );
}
