import { useState } from 'react';
import { useNurses, useCreateNurse, useReviewNurse, useBatchImportNurses } from '../hooks/useApi';
import { Card } from '../components/Card';
import { DataTable, StatusBadge } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { Form, FormField } from '../components/Form';
import { Plus, Upload, Check, X } from 'lucide-react';
import { Nurse } from '../types';

export default function NursePage() {
  const { data: nurses, isLoading } = useNurses();
  const createMutation = useCreateNurse();
  const reviewMutation = useReviewNurse();
  const batchImportMutation = useBatchImportNurses();

  const [showModal, setShowModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    department: '',
    role: '',
    maxNightShiftsPerMonth: 6,
  });
  const [importData, setImportData] = useState('');

  const resetForm = () => {
    setFormData({
      employeeId: '',
      name: '',
      department: '',
      role: '',
      maxNightShiftsPerMonth: 6,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMutation.mutateAsync(formData);
    setShowModal(false);
    resetForm();
  };

  const handleReview = async (id: number, status: string) => {
    await reviewMutation.mutateAsync({ id, status });
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = JSON.parse(importData);
      await batchImportMutation.mutateAsync(data);
      setShowImportModal(false);
      setImportData('');
    } catch (err) {
      alert('JSON 格式错误');
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">护理人员管理</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowImportModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
          >
            <Upload size={18} />
            批量导入
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
          >
            <Plus size={18} />
            新增护士
          </button>
        </div>
      </div>

      <Card>
        <DataTable
          headers={[
            { key: 'employeeId', label: '工号' },
            { key: 'name', label: '姓名' },
            { key: 'department', label: '科室' },
            { key: 'role', label: '职务' },
            { key: 'nightShifts', label: '夜班情况' },
            { key: 'status', label: '状态' },
            { key: 'actions', label: '操作', width: 'w-32' },
          ]}
          data={nurses || []}
          renderRow={(row: Nurse) => (
            <>
              <td className="px-4 py-3 text-sm font-mono">{row.employeeId}</td>
              <td className="px-4 py-3 text-sm font-medium">{row.name}</td>
              <td className="px-4 py-3 text-sm">{row.department}</td>
              <td className="px-4 py-3 text-sm">{row.role}</td>
              <td className="px-4 py-3 text-sm">
                <span className="text-gray-600">
                  {row.currentNightShiftCount}/{row.maxNightShiftsPerMonth}
                </span>
              </td>
              <td className="px-4 py-3 text-sm">
                <StatusBadge status={row.status} />
              </td>
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center gap-2">
                  {row.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleReview(row.id, 'active')}
                        className="p-1 hover:bg-green-100 rounded"
                        title="通过"
                      >
                        <Check size={16} className="text-green-600" />
                      </button>
                      <button
                        onClick={() => handleReview(row.id, 'inactive')}
                        className="p-1 hover:bg-red-100 rounded"
                        title="拒绝"
                      >
                        <X size={16} className="text-red-600" />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </>
          )}
        />
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="新增护理人员">
        <Form
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
          loading={createMutation.isLoading}
        >
          <FormField
            label="工号"
            name="employeeId"
            value={formData.employeeId}
            onChange={(v) => setFormData({ ...formData, employeeId: v })}
            required
          />
          <FormField
            label="姓名"
            name="name"
            value={formData.name}
            onChange={(v) => setFormData({ ...formData, name: v })}
            required
          />
          <FormField
            label="科室"
            name="department"
            value={formData.department}
            onChange={(v) => setFormData({ ...formData, department: v })}
            required
          />
          <FormField
            label="职务"
            name="role"
            value={formData.role}
            onChange={(v) => setFormData({ ...formData, role: v })}
            required
          />
          <FormField
            label="月度最大夜班数"
            name="maxNightShiftsPerMonth"
            type="number"
            value={formData.maxNightShiftsPerMonth}
            onChange={(v) => setFormData({ ...formData, maxNightShiftsPerMonth: Number(v) })}
          />
        </Form>
      </Modal>

      <Modal isOpen={showImportModal} onClose={() => setShowImportModal(false)} title="批量导入" size="lg">
        <Form
          onSubmit={handleImport}
          onCancel={() => setShowImportModal(false)}
          submitText="导入"
          loading={batchImportMutation.isLoading}
        >
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">
              请输入 JSON 数组格式数据，例如：
            </p>
            <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto">
              {`[{"employeeId":"N001","name":"张三","department":"内科","role":"护士"}]`}
            </pre>
          </div>
          <textarea
            value={importData}
            onChange={(e) => setImportData(e.target.value)}
            className="w-full h-40 px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
            placeholder="粘贴 JSON 数据..."
          />
        </Form>
      </Modal>
    </div>
  );
}
