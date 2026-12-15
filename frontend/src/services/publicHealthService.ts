import { apiRequest } from './apiClient';
import {
  AshaTaskOut,
  DoctorSoapNoteOut,
  OutbreakDashboardOut,
  TeleconsultQueueOut,
} from '../types/publicHealth';

interface ApiEnvelope<T> {
  status: 'success';
  data: T;
}

export const publicHealthService = {
  async getReportSoap(
    reportId: string,
    opts?: { sessionToken?: string | null; authToken?: string | null }
  ): Promise<DoctorSoapNoteOut> {
    const headers: Record<string, string> = {};
    if (opts?.sessionToken) headers['X-Kiosk-Session-Token'] = opts.sessionToken;
    if (opts?.authToken) headers.Authorization = `Bearer ${opts.authToken}`;
    const res = await apiRequest<ApiEnvelope<DoctorSoapNoteOut>>(
      `/api/reports/${encodeURIComponent(reportId)}/soap`,
      { method: 'GET', headers }
    );
    return res.data;
  },

  async pushToTeleconsult(
    reportId: string,
    opts?: { sessionToken?: string | null; authToken?: string | null }
  ): Promise<TeleconsultQueueOut> {
    const headers: Record<string, string> = {};
    if (opts?.sessionToken) headers['X-Kiosk-Session-Token'] = opts.sessionToken;
    if (opts?.authToken) headers.Authorization = `Bearer ${opts.authToken}`;
    const res = await apiRequest<ApiEnvelope<TeleconsultQueueOut>>(
      `/api/reports/${encodeURIComponent(reportId)}/teleconsult`,
      { method: 'POST', headers }
    );
    return res.data;
  },

  async listAshaTasks(token: string): Promise<AshaTaskOut[]> {
    const res = await apiRequest<ApiEnvelope<AshaTaskOut[]>>('/api/admin/asha-tasks', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },

  async completeAshaTask(taskId: string, token: string): Promise<AshaTaskOut> {
    const res = await apiRequest<ApiEnvelope<AshaTaskOut>>(
      `/api/admin/asha-tasks/${encodeURIComponent(taskId)}/complete`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return res.data;
  },

  async listTeleconsultQueue(token: string): Promise<TeleconsultQueueOut[]> {
    const res = await apiRequest<ApiEnvelope<TeleconsultQueueOut[]>>('/api/admin/teleconsult-queue', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },

  async getOutbreakAlerts(token: string): Promise<OutbreakDashboardOut> {
    const res = await apiRequest<ApiEnvelope<OutbreakDashboardOut>>('/api/admin/outbreak-alerts', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  },
};
