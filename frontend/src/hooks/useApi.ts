import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  shiftTemplateApi,
  nurseApi,
  handoverItemApi,
  bedsideTaskApi,
  gapRequestApi,
  overtimeRecordApi,
  riskAlertApi,
  calculationApi,
  statisticsApi,
  exportApi,
  seedApi,
} from '../services/api';

export const useShiftTemplates = () => useQuery('shiftTemplates', () => shiftTemplateApi.list().then((r) => r.data));
export const useShiftTemplate = (id: number) => useQuery(['shiftTemplate', id], () => shiftTemplateApi.get(id).then((r) => r.data), { enabled: !!id });
export const useCreateShiftTemplate = () => {
  const qc = useQueryClient();
  return useMutation(shiftTemplateApi.create, { onSuccess: () => qc.invalidateQueries('shiftTemplates') });
};
export const useUpdateShiftTemplate = () => {
  const qc = useQueryClient();
  return useMutation((data: { id: number; data: any }) => shiftTemplateApi.update(data.id, data.data), {
    onSuccess: () => qc.invalidateQueries('shiftTemplates'),
  });
};
export const useTransitionShiftTemplate = () => {
  const qc = useQueryClient();
  return useMutation((data: { id: number; status: string }) => shiftTemplateApi.transition(data.id, data.status), {
    onSuccess: () => qc.invalidateQueries('shiftTemplates'),
  });
};
export const useDeleteShiftTemplate = () => {
  const qc = useQueryClient();
  return useMutation(shiftTemplateApi.delete, { onSuccess: () => qc.invalidateQueries('shiftTemplates') });
};

export const useNurses = () => useQuery('nurses', () => nurseApi.list().then((r) => r.data));
export const useNurse = (id: number) => useQuery(['nurse', id], () => nurseApi.get(id).then((r) => r.data), { enabled: !!id });
export const useCreateNurse = () => {
  const qc = useQueryClient();
  return useMutation(nurseApi.create, { onSuccess: () => qc.invalidateQueries('nurses') });
};
export const useBatchImportNurses = () => {
  const qc = useQueryClient();
  return useMutation(nurseApi.batchImport, { onSuccess: () => qc.invalidateQueries('nurses') });
};
export const useReviewNurse = () => {
  const qc = useQueryClient();
  return useMutation((data: { id: number; status: string }) => nurseApi.review(data.id, data.status), {
    onSuccess: () => qc.invalidateQueries('nurses'),
  });
};

export const useHandoverItems = (params?: any) =>
  useQuery(['handoverItems', params], () => handoverItemApi.list(params).then((r) => r.data));
export const useHandoverItem = (id: number) => useQuery(['handoverItem', id], () => handoverItemApi.get(id).then((r) => r.data), { enabled: !!id });
export const useConfirmHandoverItem = () => {
  const qc = useQueryClient();
  return useMutation(handoverItemApi.confirm, { onSuccess: () => qc.invalidateQueries('handoverItems') });
};

export const useBedsideTasks = (params?: any) =>
  useQuery(['bedsideTasks', params], () => bedsideTaskApi.list(params).then((r) => r.data));
export const useBedsideTaskExceptions = () =>
  useQuery('bedsideTaskExceptions', () => bedsideTaskApi.aggregateExceptions().then((r) => r.data));

export const useGapRequests = () => useQuery('gapRequests', () => gapRequestApi.list().then((r) => r.data));
export const useGapRequestHistory = () => useQuery('gapRequestHistory', () => gapRequestApi.history().then((r) => r.data));

export const useOvertimeRecords = () => useQuery('overtimeRecords', () => overtimeRecordApi.list().then((r) => r.data));

export const useRiskAlerts = () => useQuery('riskAlerts', () => riskAlertApi.list().then((r) => r.data));
export const useResolveRiskAlert = () => {
  const qc = useQueryClient();
  return useMutation(riskAlertApi.resolve, { onSuccess: () => qc.invalidateQueries('riskAlerts') });
};

export const useShiftCoverage = () => useQuery('shiftCoverage', () => calculationApi.shiftCoverage().then((r) => r.data));
export const useHandoverPunctuality = () =>
  useQuery('handoverPunctuality', () => calculationApi.handoverPunctuality().then((r) => r.data));
export const useOvertimeBalance = () =>
  useQuery('overtimeBalance', () => calculationApi.overtimeBalance().then((r) => r.data));

export const useDashboardStats = () => useQuery('dashboardStats', () => statisticsApi.dashboard().then((r) => r.data));
export const useTrends = () => useQuery('trends', () => statisticsApi.trends().then((r) => r.data));

export const useExportJson = () => useMutation(exportApi.json);
export const useExportCsv = () => useMutation(exportApi.csv);

export const useResetSeed = () => {
  const qc = useQueryClient();
  return useMutation(seedApi.reset, { onSuccess: () => qc.invalidateQueries() });
};
