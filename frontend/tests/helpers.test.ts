import { describe, it, expect } from 'vitest';
import {
  formatDate,
  formatDateTime,
  getStatusLabel,
  getStatusColor,
  getRiskLevelLabel,
  getRiskLevelColor,
  getShiftTypeLabel,
  calculateCoverageRate,
  isOverdue,
  getDeadlineStatus,
  truncateText,
  sortByPriority,
  groupBy,
  sumBy,
} from '../src/utils/helpers';

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = '2024-01-15T10:30:00Z';
    const result = formatDate(date);
    expect(result).toMatch(/2024/);
  });

  it('should return dash for null', () => {
    expect(formatDate(null)).toBe('-');
    expect(formatDate(undefined)).toBe('-');
  });
});

describe('formatDateTime', () => {
  it('should format datetime correctly', () => {
    const date = '2024-01-15T10:30:00Z';
    const result = formatDateTime(date);
    expect(result).toMatch(/2024/);
  });

  it('should return dash for null', () => {
    expect(formatDateTime(null)).toBe('-');
  });
});

describe('getStatusLabel', () => {
  it('should return correct labels', () => {
    expect(getStatusLabel('active')).toBe('活跃');
    expect(getStatusLabel('pending')).toBe('待处理');
    expect(getStatusLabel('exception')).toBe('异常');
    expect(getStatusLabel('overdue')).toBe('超期');
    expect(getStatusLabel('closed')).toBe('已关闭');
    expect(getStatusLabel('review')).toBe('待复核');
  });

  it('should return original value for unknown status', () => {
    expect(getStatusLabel('unknown')).toBe('unknown');
  });
});

describe('getStatusColor', () => {
  it('should return correct color classes', () => {
    expect(getStatusColor('active')).toContain('green');
    expect(getStatusColor('pending')).toContain('yellow');
    expect(getStatusColor('exception')).toContain('red');
    expect(getStatusColor('overdue')).toContain('red');
  });
});

describe('getRiskLevelLabel', () => {
  it('should return correct labels', () => {
    expect(getRiskLevelLabel('low')).toBe('低风险');
    expect(getRiskLevelLabel('medium')).toBe('中风险');
    expect(getRiskLevelLabel('high')).toBe('高风险');
    expect(getRiskLevelLabel('critical')).toBe('严重');
  });
});

describe('getRiskLevelColor', () => {
  it('should return correct color classes', () => {
    expect(getRiskLevelColor('low')).toContain('blue');
    expect(getRiskLevelColor('medium')).toContain('yellow');
    expect(getRiskLevelColor('high')).toContain('orange');
    expect(getRiskLevelColor('critical')).toContain('red');
  });
});

describe('getShiftTypeLabel', () => {
  it('should return correct labels', () => {
    expect(getShiftTypeLabel('day')).toBe('白班');
    expect(getShiftTypeLabel('night')).toBe('夜班');
    expect(getShiftTypeLabel('evening')).toBe('晚班');
    expect(getShiftTypeLabel('holiday')).toBe('节假日');
  });
});

describe('calculateCoverageRate', () => {
  it('should calculate rate correctly', () => {
    expect(calculateCoverageRate(4, 4)).toBe(100);
    expect(calculateCoverageRate(3, 4)).toBe(75);
    expect(calculateCoverageRate(2, 4)).toBe(50);
  });

  it('should cap at 100%', () => {
    expect(calculateCoverageRate(5, 4)).toBe(100);
  });

  it('should handle zero required', () => {
    expect(calculateCoverageRate(0, 0)).toBe(100);
  });
});

describe('isOverdue', () => {
  it('should return true for past dates', () => {
    const pastDate = new Date();
    pastDate.setHours(pastDate.getHours() - 1);
    expect(isOverdue(pastDate)).toBe(true);
  });

  it('should return false for future dates', () => {
    const futureDate = new Date();
    futureDate.setHours(futureDate.getHours() + 1);
    expect(isOverdue(futureDate)).toBe(false);
  });

  it('should return false for null', () => {
    expect(isOverdue(null)).toBe(false);
  });
});

describe('getDeadlineStatus', () => {
  it('should return overdue for past dates', () => {
    const pastDate = new Date();
    pastDate.setHours(pastDate.getHours() - 1);
    expect(getDeadlineStatus(pastDate)).toBe('overdue');
  });

  it('should return warning for near deadlines', () => {
    const nearDate = new Date();
    nearDate.setMinutes(nearDate.getMinutes() + 60);
    expect(getDeadlineStatus(nearDate)).toBe('warning');
  });

  it('should return normal for far deadlines', () => {
    const farDate = new Date();
    farDate.setHours(farDate.getHours() + 5);
    expect(getDeadlineStatus(farDate)).toBe('normal');
  });
});

describe('truncateText', () => {
  it('should truncate long text', () => {
    const longText = '这是一段很长的文本需要被截断处理';
    const result = truncateText(longText, 10);
    expect(result.length).toBe(13); // 10 + '...'
    expect(result.endsWith('...')).toBe(true);
  });

  it('should not truncate short text', () => {
    const shortText = '短文本';
    const result = truncateText(shortText, 10);
    expect(result).toBe(shortText);
  });

  it('should handle null', () => {
    expect(truncateText(null)).toBe('');
    expect(truncateText(undefined)).toBe('');
  });
});

describe('sortByPriority', () => {
  it('should sort by priority order', () => {
    const items = [
      { id: 1, level: 'low' },
      { id: 2, level: 'critical' },
      { id: 3, level: 'high' },
      { id: 4, level: 'medium' },
    ];

    const sorted = sortByPriority(items, 'level');
    expect(sorted[0].level).toBe('critical');
    expect(sorted[1].level).toBe('high');
    expect(sorted[2].level).toBe('medium');
    expect(sorted[3].level).toBe('low');
  });
});

describe('groupBy', () => {
  it('should group items by key', () => {
    const items = [
      { id: 1, category: 'A' },
      { id: 2, category: 'B' },
      { id: 3, category: 'A' },
    ];

    const grouped = groupBy(items, 'category');
    expect(grouped['A'].length).toBe(2);
    expect(grouped['B'].length).toBe(1);
  });
});

describe('sumBy', () => {
  it('should sum numeric values', () => {
    const items = [
      { id: 1, value: 10 },
      { id: 2, value: 20 },
      { id: 3, value: 30 },
    ];

    const total = sumBy(items, 'value');
    expect(total).toBe(60);
  });

  it('should handle non-numeric values', () => {
    const items = [
      { id: 1, value: 10 },
      { id: 2, value: 'not a number' as any },
      { id: 3, value: 30 },
    ];

    const total = sumBy(items, 'value');
    expect(total).toBe(40);
  });
});
