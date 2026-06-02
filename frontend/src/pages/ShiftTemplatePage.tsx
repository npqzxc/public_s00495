import { useState } from 'react';
import { useShiftTemplates, useCreateShiftTemplate, useUpdateShiftTemplate, useTransitionShiftTemplate, useDeleteShiftTemplate } from '../hooks/useApi';
import { Card } from '../components/Card';
import { DataTable, StatusBadge } from '../components/DataTable';
import { Modal } from '../components/Modal';
import { Form, FormField } from '../components/Form';
import { Plus, Edit, Trash2, Power } from 'lucide-react';
import { ShiftTemplate } from '../types';

export default function ShiftTemplatePage() {
  const { data: templates, isLoading } = useShiftTemplates();
  const createMutation = useCreateShiftTemplate();
  const updateMutation = useUpdateShiftTemplate();
  const transitionMutation = useTransitionShiftTemplate();
  const deleteMutation = useDeleteShiftTemplate();

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ShiftTemplate | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    shiftType: 'day',
    requiredNurses: 1,
    startTime: '08:00',
    endTime: '16:00',
  });

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      shiftType: 'day',
      requiredNurses: 1,
      startTime: '08:00',
      endTime: '16:00',
    });
    setEditingItem(null);
  };

  const handleOpenModal = (item?: ShiftTemplate) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        code: item.code,
        name: item.name,
        shiftType: item.shiftType,
        requiredNurses: item.requiredNurses,
        startTime: item.startTime,
        endTime: item.endTime,
      });
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      await updateMutation.mutateAsync({ id: editingItem.id, data: formData });
    } else {
      await createMutation.mutateAsync(formData);
    }
    setShowModal(false);
    resetForm();
  };

  const handleTransition = async (id: number, status: string) => {
    await transitionMutation.mutateAsync({ id, status });
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除此班次模板吗？')) {
      await deleteMutation.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">加载中...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">班次模板管理</h2>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
        >
          <Plus size={18} />
          新增班次
        </button>
      </div>

      <Card>
        <DataTable
          headers={[
            { key: 'code', label: '编号' },
            { key: 'name', label: '名称' },
            { key: 'shiftType', label: '班次类型' },
            { key: 'time', label: '时间' },
            { key: 'requiredNurses', label: '需求人数' },
            { key: 'status', label: '状态' },
            { key: 'actions', label: '操作', width: 'w-40' },
          ]}
          data={templates || []}
          renderRow={(row: ShiftTemplate) => (
            <>
              <td className="px-4 py-3 text-sm font-mono">{row.code}</td>
              <td className="px-4 py-3 text-sm">{row.name}</td>
              <td className="px-4 py-3 text-sm">
                {row.shiftType === 'day' && '白班'}
                {row.shiftType === 'night' && '夜班'}
                {row.shiftType === 'evening' && '晚班'}
                {row.shiftType === 'holiday' && '节假日'}
              </td>
              <td className="px-4 py-3 text-sm">
                {row.startTime} - {row.endTime}
              </td>
              <td className="px-4 py-3 text-sm">{row.requiredNurses}</td>
              <td className="px-4 py-3 text-sm">
                <StatusBadge status={row.status} />
              </td>
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(row)}
                    className="p-1 hover:bg-gray-100 rounded"
                    title="编辑"
                  >
                    <Edit size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleTransition(row.id, row.status === 'active' ? 'inactive' : 'active')}
                    className="p-1 hover:bg-gray-100 rounded"
                    title={row.status === 'active' ? '停用' : '启用'}
                  >
                    <Power size={16} className={row.status === 'active' ? 'text-green-600' : 'text-gray-400'} />
                  </button>
                  <button
                    onClick={() => handleDelete(row.id)}
                    className="p-1 hover:bg-gray-100 rounded"
                    title="删除"
                  >
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </td>
            </>
          )}
        />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingItem ? '编辑班次模板' : '新增班次模板'}
      >
        <Form
          onSubmit={handleSubmit}
          onCancel={() => setShowModal(false)}
          submitText={editingItem ? '保存' : '创建'}
          loading={createMutation.isLoading || updateMutation.isLoading}
        >
          <FormField
            label="编号"
            name="code"
            value={formData.code}
            onChange={(v) => setFormData({ ...formData, code: v })}
            required
            placeholder="如：SHIFT-001"
          />
          <FormField
            label="名称"
            name="name"
            value={formData.name}
            onChange={(v) => setFormData({ ...formData, name: v })}
            required
            placeholder="如：白班-内科护理站"
          />
          <FormField
            label="班次类型"
            name="shiftType"
            type="select"
            value={formData.shiftType}
            onChange={(v) => setFormData({ ...formData, shiftType: v })}
            options={[
              { value: 'day', label: '白班' },
              { value: 'night', label: '夜班' },
              { value: 'evening', label: '晚班' },
              { value: 'holiday', label: '节假日' },
            ]}
            required
          />
          <FormField
            label="需求人数"
            name="requiredNurses"
            type="number"
            value={formData.requiredNurses}
            onChange={(v) => setFormData({ ...formData, requiredNurses: Number(v) })}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="开始时间"
              name="startTime"
              value={formData.startTime}
              onChange={(v) => setFormData({ ...formData, startTime: v })}
              required
              placeholder="08:00"
            />
            <FormField
              label="结束时间"
              name="endTime"
              value={formData.endTime}
              onChange={(v) => setFormData({ ...formData, endTime: v })}
              required
              placeholder="16:00"
            />
          </div>
        </Form>
      </Modal>
    </div>
  );
}
