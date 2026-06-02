import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: '正常',
    inactive: '停用',
    pending: '待处理',
    exception: '异常',
    overdue: '超时',
    closed: '已关闭',
    review: '待复核',
  };
  return labels[status] || status;
}

export function getRiskLevelLabel(level: string): string {
  const labels: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高',
    critical: '紧急',
  };
  return labels[level] || level;
}

export function getShiftTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    day: '白班',
    night: '夜班',
    evening: '晚班',
    holiday: '节假日',
  };
  return labels[type] || type;
}

export function getStatusClass(status: string): string {
  const classes: Record<string, string> = {
    active: 'status-active',
    inactive: 'status-closed',
    pending: 'status-pending',
    exception: 'status-exception',
    overdue: 'status-overdue',
    closed: 'status-closed',
    review: 'status-review',
  };
  return classes[status] || '';
}

export function getRiskLevelClass(level: string): string {
  const classes: Record<string, string> = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  };
  return classes[level] || '';
}
