import { useState, useCallback } from 'react';
import { api } from '../services/api';

export function useCalculation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculateShiftCoverage = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.calculateShiftCoverage();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '计算班次覆盖率失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const calculateOvertimeBalance = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.calculateOvertimeBalance();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '计算加班均衡度失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const calculateHandoverPunctuality = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.calculateHandoverPunctuality();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '计算交接准时率失败');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    calculateShiftCoverage,
    calculateOvertimeBalance,
    calculateHandoverPunctuality,
  };
}

export function useStatistics() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getDashboardStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getDashboardStats();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取统计数据失败');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getShiftStatistics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getShiftStatistics();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取班次统计失败');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getHandoverStatistics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getHandoverStatistics();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取交接统计失败');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    getDashboardStats,
    getShiftStatistics,
    getHandoverStatistics,
  };
}

export function useExport() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exportToCsv = useCallback(async (entity: string) => {
    setLoading(true);
    setError(null);
    try {
      const blob = await api.exportToCsv(entity);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${entity}_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : '导出失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const exportToJson = useCallback(async (entity: string) => {
    setLoading(true);
    setError(null);
    try {
      const blob = await api.exportToJson(entity);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${entity}_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : '导出失败');
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, exportToCsv, exportToJson };
}

export function useSeed() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetSeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await api.resetSeed();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : '重置数据失败');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, resetSeed };
}
