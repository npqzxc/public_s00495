import { useBedsideTasks, useBedsideTaskExceptions } from '../hooks/useApi';
import { Card, StatCard } from '../components/Card';
import { DataTable, StatusBadge } from '../components/DataTable';
import { BedDouble, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { BedsideTask } from '../types';
import { formatDateTime } from '../utils';
import { useState } from 'react';

export default function BedsideTaskPage() {
  const [view, setView] = useState<'list' | 'aggregate'>('list');
  const { data: tasks, isLoading } = useBedsideTasks();
  const { data: exceptions, isLoading: exceptionsLoading } = useBedsideTaskExceptions();

  const stats = {
    total: tasks?.length || 0,
    pending: tasks?.filter((t: BedsideTask) => t.status === 'pending').length || 0,
    closed: tasks?.filter((t: BedsideTask) => t.status === 'closed').length || 0,
    exception: tasks?.filter((t: BedsideTask) => t.status === 'exception').length || 0,
  };

  if (isLoading || exceptionsLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">床旁任务管理</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView('list')}
            className={`px-4 py-2 rounded-md ${view === 'list' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            列表视图
          </button>
          <button
            onClick={() => setView('aggregate')}
            className={`px-4 py-2 rounded-md ${view === 'aggregate' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            异常聚合
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="任务总数" value={stats.total} icon={<BedDouble className="w-5 h-5" />} color="blue" />
        <StatCard title="待处理" value={stats.pending} icon={<Clock className="w-5 h-5" />} color="yellow" />
        <StatCard title="已完成" value={stats.closed} icon={<CheckCircle className="w-5 h-5" />} color="green" />
        <StatCard title="异常" value={stats.exception} icon={<AlertTriangle className="w-5 h-5" />} color="red" />
      </div>

      {view === 'list' ? (
        <Card>
          <DataTable
            headers={[
              { key: 'bedNumber', label: '床位' },
              { key: 'patientName', label: '患者' },
              { key: 'title', label: '任务' },
              { key: 'timeWindow', label: '时间窗口' },
              { key: 'status', label: '状态' },
              { key: 'updatedAt', label: '更新时间' },
            ]}
            data={tasks || []}
            renderRow={(row: BedsideTask) => (
              <>
                <td className="px-4 py-3 text-sm font-mono">{row.bedNumber}</td>
                <td className="px-4 py-3 text-sm">{row.patientName}</td>
                <td className="px-4 py-3 text-sm">{row.title}</td>
                <td className="px-4 py-3 text-sm">{row.timeWindow}</td>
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
          {(exceptions || []).map((ex: any) => (
            <Card key={ex.bedNumber}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <BedDouble className="w-5 h-5 text-red-500" />
                  <span className="font-semibold">{ex.bedNumber}</span>
                  <span className="text-sm text-gray-500">异常任务 {ex.count} 项</span>
                </div>
              </div>
              <div className="space-y-2">
                {ex.tasks.map((t: BedsideTask) => (
                  <div key={t.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium">{t.title}</p>
                      <p className="text-sm text-red-600 mt-1">原因：{t.exceptionReason}</p>
                    </div>
                    <StatusBadge status={t.status} />
                  </div>
                ))}
              </div>
            </Card>
          ))}
          {exceptions?.length === 0 && (
            <Card>
              <div className="text-center py-8 text-gray-500">暂无异常任务</div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
