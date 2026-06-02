import { useDashboardStats, useShiftCoverage, useRiskAlerts } from '../hooks/useApi';
import { Card, StatCard } from '../components/Card';
import { DataTable, StatusBadge, RiskBadge } from '../components/DataTable';
import { AlertTriangle, Users, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: coverage, isLoading: coverageLoading } = useShiftCoverage();
  const { data: alerts, isLoading: alertsLoading } = useRiskAlerts();

  if (statsLoading || coverageLoading || alertsLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">业务入口 - 识别班次缺口</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="班次总数"
          value={stats?.totalShifts || 0}
          icon={<Clock className="w-6 h-6" />}
          color="blue"
        />
        <StatCard
          title="在岗护士"
          value={stats?.activeNurses || 0}
          icon={<Users className="w-6 h-6" />}
          color="green"
        />
        <StatCard
          title="待处理交接"
          value={stats?.pendingHandovers || 0}
          icon={<CheckCircle className="w-6 h-6" />}
          color="yellow"
        />
        <StatCard
          title="异常任务"
          value={stats?.exceptionTasks || 0}
          icon={<XCircle className="w-6 h-6" />}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="班次覆盖率">
          <DataTable
            headers={[
              { key: 'shiftName', label: '班次名称' },
              { key: 'requiredNurses', label: '需求人数' },
              { key: 'assignedNurses', label: '已分配' },
              { key: 'coverageRate', label: '覆盖率' },
              { key: 'status', label: '状态' },
            ]}
            data={coverage || []}
            renderRow={(row) => (
              <>
                <td className="px-4 py-3 text-sm">{row.shiftName}</td>
                <td className="px-4 py-3 text-sm">{row.requiredNurses}</td>
                <td className="px-4 py-3 text-sm">{row.assignedNurses}</td>
                <td className="px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          row.coverageRate >= 100
                            ? 'bg-green-500'
                            : row.coverageRate >= 80
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(100, row.coverageRate)}%` }}
                      />
                    </div>
                    <span className="text-xs">{row.coverageRate}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">
                  {row.hasGap ? (
                    <span className="text-red-600 font-medium">缺口</span>
                  ) : (
                    <span className="text-green-600">正常</span>
                  )}
                </td>
              </>
            )}
          />
        </Card>

        <Card title="风险提醒">
          <div className="space-y-3">
            {(alerts || []).slice(0, 5).map((alert: any) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <AlertTriangle
                  className={`w-5 h-5 mt-0.5 ${
                    alert.status === 'active' ? 'text-red-500' : 'text-gray-400'
                  }`}
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{alert.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <StatusBadge status={alert.status} />
                    <span className="text-xs text-gray-500">{alert.alertType}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-600">{stats?.openGaps || 0}</p>
            <p className="text-sm text-gray-500 mt-1">待处理缺口</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-600">{stats?.highRiskAlerts || 0}</p>
            <p className="text-sm text-gray-500 mt-1">活跃风险提醒</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">{stats?.overtimeRecords || 0}</p>
            <p className="text-sm text-gray-500 mt-1">加班记录数</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
