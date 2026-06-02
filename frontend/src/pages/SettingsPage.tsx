import { useState } from 'react';
import { useResetSeed, useExportJson, useExportCsv } from '../hooks/useApi';
import { Card } from '../components/Card';
import { Download, RefreshCw, FileJson, FileSpreadsheet } from 'lucide-react';

export default function SettingsPage() {
  const resetSeedMutation = useResetSeed();
  const exportJsonMutation = useExportJson();
  const exportCsvMutation = useExportCsv();

  const handleResetSeed = async () => {
    if (confirm('确定要重置所有数据吗？此操作不可恢复。')) {
      await resetSeedMutation.mutateAsync();
      alert('数据已重置');
    }
  };

  const handleExportJson = async () => {
    const result = await exportJsonMutation.mutateAsync();
    const blob = new Blob([JSON.stringify(result.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nursing-shift-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = async (entity: string) => {
    const result = await exportCsvMutation.mutateAsync(entity);
    const blob = result.data;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entity}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">配置管理</h2>

      <Card title="数据管理">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">重置测试数据</p>
              <p className="text-sm text-gray-500">清除所有数据并重新生成测试数据</p>
            </div>
            <button
              onClick={handleResetSeed}
              disabled={resetSeedMutation.isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
            >
              <RefreshCw size={18} />
              {resetSeedMutation.isLoading ? '重置中...' : '重置数据'}
            </button>
          </div>
        </div>
      </Card>

      <Card title="数据导出">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">导出 JSON</p>
              <p className="text-sm text-gray-500">导出所有数据为 JSON 格式</p>
            </div>
            <button
              onClick={handleExportJson}
              disabled={exportJsonMutation.isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              <FileJson size={18} />
              导出 JSON
            </button>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="font-medium mb-3">导出 CSV</p>
            <div className="flex flex-wrap gap-2">
              {['shift_templates', 'nurses', 'handover_items', 'bedside_tasks', 'gap_requests', 'overtime_records', 'risk_alerts'].map((entity) => (
                <button
                  key={entity}
                  onClick={() => handleExportCsv(entity)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm"
                >
                  <FileSpreadsheet size={14} />
                  {entity}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card title="业务规则说明">
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="font-medium text-blue-800">关键岗位覆盖规则</p>
            <p className="text-sm text-blue-600 mt-1">每个班次必须至少一人覆盖，缺口自动进入协调队列</p>
          </div>
          <div className="p-3 bg-yellow-50 rounded-lg">
            <p className="font-medium text-yellow-800">夜班连续限制</p>
            <p className="text-sm text-yellow-600 mt-1">连续夜班超过规则阈值时不得继续分配，除非手动标记临时支援</p>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <p className="font-medium text-orange-800">交接事项排序</p>
            <p className="text-sm text-orange-600 mt-1">交接事项按风险等级、截止时间和负责班次计算排序</p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <p className="font-medium text-green-800">加班均衡度计算</p>
            <p className="text-sm text-green-600 mt-1">根据近30天加班小时和夜班次数综合计算均衡度评分</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
