import {
  ReviewStatus,
  SymptomAssessInput,
  SymptomAssessmentOut,
  SymptomInterpretInput,
  SymptomInterpretResult,
  SymptomStatusOut,
} from '../types/symptoms';
import { apiRequest } from './apiClient';

interface ApiEnvelope<T> {
  status: 'success';
  data: T;
}

export const symptomService = {
  async getEngineStatus(): Promise<SymptomStatusOut> {
    const res = await apiRequest<ApiEnvelope<SymptomStatusOut>>('/api/symptoms/status', {
      method: 'GET',
      timeoutMs: 5000,
    });
    return res.data;
  },

  async interpretUtterance(payload: SymptomInterpretInput): Promise<SymptomInterpretResult> {
    const res = await apiRequest<ApiEnvelope<SymptomInterpretResult>>('/api/symptoms/interpret', {
      method: 'POST',
      timeoutMs: 25000,
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async assessSymptoms(payload: SymptomAssessInput): Promise<SymptomAssessmentOut> {
    const res = await apiRequest<ApiEnvelope<SymptomAssessmentOut>>('/api/symptoms/assess', {
      method: 'POST',
      timeoutMs: 25000,
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async listFacilityAssessments(token: string, limit = 25): Promise<SymptomAssessmentOut[]> {
    const res = await apiRequest<ApiEnvelope<SymptomAssessmentOut[]>>(
      `/api/symptoms/facility/assessments?limit=${limit}`,
      {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return res.data;
  },

  async reviewAssessment(
    assessmentId: string,
    reviewStatus: ReviewStatus,
    reviewNote: string | null,
    token: string
  ): Promise<SymptomAssessmentOut> {
    const res = await apiRequest<ApiEnvelope<SymptomAssessmentOut>>(
      `/api/symptoms/assessment/${encodeURIComponent(assessmentId)}/review`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          review_status: reviewStatus,
          review_note: reviewNote,
        }),
      }
    );
    return res.data;
  },
};
