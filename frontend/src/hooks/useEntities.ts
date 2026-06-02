import { useState, useCallback } from 'react';
import { api } from '../services/api';

export function useShiftTemplates() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getShiftTemplates();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取班次模板失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (payload: any) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.createShiftTemplate(payload);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建班次模板失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const update = useCallback(async (id: number, payload: any) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.updateShiftTemplate(id, payload);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新班次模板失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll, create, update };
}

export function useNurses() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getNurses();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取护理人员失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const batchImport = useCallback(async (nurses: any[]) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.batchImportNurses(nurses);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '批量导入失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll, batchImport };
}

export function useHandoverItems() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async (filters?: any) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getHandoverItems(filters);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取交接事项失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const confirm = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.confirmHandoverItem(id);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '确认交接事项失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll, confirm };
}

export function useBedsideTasks() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getBedsideTasks();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取床旁任务失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getExceptions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getBedsideTaskExceptions();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取异常任务失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll, getExceptions };
}

export function useGapRequests() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getGapRequests();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取缺口申请失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (payload: any) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.createGapRequest(payload);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建缺口申请失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll, create };
}

export function useOvertimeRecords() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getOvertimeRecords();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取加班记录失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll };
}

export function useRiskAlerts() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getRiskAlerts();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取风险提醒失败');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const resolve = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.resolveRiskAlert(id);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '解决风险提醒失败');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchAll, resolve };
}
