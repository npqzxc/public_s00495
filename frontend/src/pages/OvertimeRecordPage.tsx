import { useOvertimeRecords, useOvertimeBalance } from '../hooks/useApi';
import { Card, StatCard } from '../components/Card';
import { DataTable, StatusBadge, RiskBadge } from '../components/DataTable';
import { OvertimeRecord } from '../types';
import { formatDateTime } from '../utils';
import { useState } from 'react';
import { Clock, TrendingDown, AlertCircle } from 'lucide-react';

export default function OvertimeRecordPage() {
  const [view, setView] = useState<'list' | 'balance'>('list');
  const { data: records, isLoading } = useOvertimeRecords();
  const { data: balance, isLoading: balanceLoading } = useOvertimeBalance();

  if (isLoading || balanceLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">加班记录与均衡度</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView('list')}
            className={`px-4 py-2 rounded-md ${view === 'list' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            记录列表
          </button>
          <button
            onClick={() => setView('balance')}
            className={`px-4 py-2 rounded-md ${view === 'balance' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            均衡度分析
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <Card>
          <DataTable
            headers={[
              { key: 'nurseId', label: '护士ID' },
              { key: 'overtimeHours', label: '加班小时' },
              { key: 'nightShiftCount', label: '夜班次数' },
              { key: 'riskLevel', label: '风险等级' },
              { key: 'status', label: '状态' },
              { key: 'updatedAt', label: '更新时间' },
            ]}
            data={records || []}
            renderRow={(row: OvertimeRecord) => (
              <>
                <td className="px-4 py-3 text-sm">{row.nurseId}</td>
                <td className="px-4 py-3 text-sm">{row.overtimeHours}h</td>
                <td className="px-4 py-3 text-sm">{row.nightShiftCount}次</td>
                <td className="px-4 py-3 text-sm">
                  <RiskBadge level={row.riskLevel} />
                </td>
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
      ) : (
        <div className="space-y-4">
          {(balance || []).map((b: any) => (
            <Card key={b.nurseId}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold">{b.nurseName}</p>
                    <p className="text-sm text-gray-500">{b.reason}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{b.totalOvertimeHours}h</p>
                    <p className="text-xs text-gray-500">加班时长</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{b.nightShiftCount}次</p>
                    <p className="text-xs text-gray-500">夜班次数</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${
                      b.balanceScore >= 70 ? 'text-green-600' :
                      b.balanceScore >= 50 ? 'text-yellow-600' :
                      b.balanceScore >= 30 ? 'text-orange-600' : 'text-red-600'
                    }`}>
                      {b.balanceScore}
                    </p>
                    <p className="text-xs text-gray-500">均衡度评分</p>
                  </div>
                  <RiskBadge level={b.riskLevel} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
