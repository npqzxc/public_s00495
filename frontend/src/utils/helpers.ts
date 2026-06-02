export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatDateTime(date: string | Date | null | undefined): string {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTime(time: string | null | undefined): string {
  if (!time) return '-';
  return time;
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: '活跃',
    inactive: '停用',
    pending: '待处理',
    exception: '异常',
    overdue: '超期',
    closed: '已关闭',
    review: '待复核',
  };
  return labels[status] || status;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    pending: 'bg-yellow-100 text-yellow-800',
    exception: 'bg-red-100 text-red-800',
    overdue: 'bg-red-200 text-red-900',
    closed: 'bg-gray-200 text-gray-700',
    review: 'bg-orange-100 text-orange-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export function getRiskLevelLabel(level: string): string {
  const labels: Record<string, string> = {
    low: '低风险',
    medium: '中风险',
    high: '高风险',
    critical: '严重',
  };
  return labels[level] || level;
}

export function getRiskLevelColor(level: string): string {
  const colors: Record<string, string> = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  };
  return colors[level] || 'bg-gray-100 text-gray-800';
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

export function calculateCoverageRate(assigned: number, required: number): number {
  if (required === 0) return 100;
  return Math.min(100, Math.round((assigned / required) * 100));
}

export function isOverdue(deadline: string | Date | null | undefined): boolean {
  if (!deadline) return false;
  return new Date(deadline) < new Date();
}

export function getDeadlineStatus(deadline: string | Date | null | undefined): 'normal' | 'warning' | 'overdue' {
  if (!deadline) return 'normal';
  const d = new Date(deadline);
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  const hours = diff / (1000 * 60 * 60);
  
  if (hours < 0) return 'overdue';
  if (hours < 2) return 'warning';
  return 'normal';
}

export function truncateText(text: string | null | undefined, maxLength: number = 50): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function sortByPriority<T>(
  items: T[],
  priorityField: keyof T,
  priorityOrder: string[] = ['critical', 'high', 'medium', 'low']
): T[] {
  return [...items].sort((a, b) => {
    const aPriority = String(a[priorityField]);
    const bPriority = String(b[priorityField]);
    return priorityOrder.indexOf(aPriority) - priorityOrder.indexOf(bPriority);
  });
}

export function groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
  return items.reduce((acc, item) => {
    const groupKey = String(item[key]);
    if (!acc[groupKey]) acc[groupKey] = [];
    acc[groupKey].push(item);
    return acc;
  }, {} as Record<string, T[]>);
}

export function sumBy<T>(items: T[], field: keyof T): number {
  return items.reduce((sum, item) => {
    const value = item[field];
    return sum + (typeof value === 'number' ? value : 0);
  }, 0);
}
