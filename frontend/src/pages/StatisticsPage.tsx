import { useDashboardStats, useTrends, useHandoverPunctuality, useShiftCoverage } from '../hooks/useApi';
import { Card, StatCard } from '../components/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, CheckCircle, AlertTriangle } from 'lucide-react';

const COLORS = ['#22c55e', '#eab308', '#f97316', '#ef4444'];

export default function StatisticsPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: trends, isLoading: trendsLoading } = useTrends();
  const { data: punctuality, isLoading: punctualityLoading } = useHandoverPunctuality();
  const { data: coverage, isLoading: coverageLoading } = useShiftCoverage();

  if (statsLoading || trendsLoading || punctualityLoading || coverageLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  const coveragePieData = [
    { name: '正常覆盖', value: coverage?.filter((c: any) => !c.hasGap).length || 0 },
    { name: '存在缺口', value: coverage?.filter((c: any) => c.hasGap).length || 0 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">统计分析</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="班次总数" value={stats?.totalShifts || 0} icon={<TrendingUp className="w-5 h-5" />} color="blue" />
        <StatCard title="在岗护士" value={stats?.activeNurses || 0} icon={<Users className="w-5 h-5" />} color="green" />
        <StatCard title="交接准时率" value={`${punctuality?.punctualityRate || 0}%`} icon={<CheckCircle className="w-5 h-5" />} color="yellow" />
        <StatCard title="活跃风险" value={stats?.highRiskAlerts || 0} icon={<AlertTriangle className="w-5 h-5" />} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="交接事项趋势">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends?.slice(-7) || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="handoverConfirmed" stroke="#3b82f6" name="已确认交接" />
                <Line type="monotone" dataKey="taskCompleted" stroke="#22c55e" name="完成任务" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="班次覆盖情况">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={coveragePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label
                >
                  {coveragePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm">正常覆盖</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm">存在缺口</span>
            </div>
          </div>
        </Card>
      </div>

      <Card title="交接准时率详情">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-3xl font-bold text-blue-600">{punctuality?.totalItems || 0}</p>
            <p className="text-sm text-gray-500">总交接事项</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-3xl font-bold text-green-600">{punctuality?.confirmedItems || 0}</p>
            <p className="text-sm text-gray-500">已确认</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-3xl font-bold text-red-600">{punctuality?.overdueItems || 0}</p>
            <p className="text-sm text-gray-500">超期未确认</p>
          </div>
        </div>
        {(punctuality?.riskItems?.length || 0) > 0 && (
          <div>
            <h4 className="font-medium mb-2">风险事项</h4>
            <div className="space-y-2">
              {punctuality?.riskItems?.slice(0, 5).map((item: any) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-red-600">{item.reason}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.riskLevel === 'critical' ? 'bg-red-100 text-red-800' :
                    item.riskLevel === 'high' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.riskLevel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
