import React, { useCallback, useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  CloudOff,
  Database,
  Eye,
  EyeOff,
  Info,
  Loader2,
  LogIn,
  LogOut,
  RefreshCw,
  Server,
  Shield,
  UploadCloud,
} from 'lucide-react';
import { useKiosk } from '../context/KioskContext';
import { adminService } from '../services/adminService';
import { ApiClientError } from '../services/apiClient';
import { StaffSymptomReviewPanel } from '../components/symptoms/StaffSymptomReviewPanel';
import { StaffKioskSetupPanel } from '../components/staff/StaffKioskSetupPanel';
import { PublicHealthOpsPanel } from '../components/admin/PublicHealthOpsPanel';
import { PatientHealthRecordScreen } from './PatientHealthRecordScreen';
import {
  AdminOverviewData,
  StaffProfile,
  SyncRunResult,
  SyncStatusSnapshot,
} from '../types/admin';

export const AdminDashboardScreen: React.FC = () => {
  const { t, language, setClassicStepMode, setActiveScreen } = useKiosk();
  const formId = useId();

  const [syncStatus, setSyncStatus] = useState<SyncStatusSnapshot | null>(null);
  const [backendReachable, setBackendReachable] = useState<boolean | null>(null);
  const [loadingStatus, setLoadingStatus] = useState<boolean>(true);

  const [staff, setStaff] = useState<StaffProfile | null>(null);
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [syncRunning, setSyncRunning] = useState<boolean>(false);
  const [syncFeedback, setSyncFeedback] = useState<SyncRunResult | null>(null);

  const loadDiagnostics = useCallback(async () => {
    setLoadingStatus(true);
    try {
      const snapshot = await adminService.fetchSyncStatus();
      setSyncStatus(snapshot);
      setBackendReachable(true);
    } catch {
      setSyncStatus(null);
      setBackendReachable(false);
    } finally {
      setLoadingStatus(false);
    }

    const token = adminService.getStoredToken();
    if (!token) {
      setStaff(null);
      setOverview(null);
      return;
    }

    try {
      const profile = await adminService.fetchStaffMe(token);
      setStaff(profile);
      const overviewData = await adminService.fetchAdminOverview(token);
      setOverview(overviewData);
      setSyncStatus(overviewData.sync_status);
      setBackendReachable(true);
    } catch (err) {
      if (err instanceof ApiClientError && err.code === 'UNAUTHORIZED') {
        setStaff(null);
        setOverview(null);
        setAuthError(t.adminDashboard.sessionExpiredError);
      }
    }
  }, [t.adminDashboard.sessionExpiredError]);

  useEffect(() => {
    void loadDiagnostics();
  }, [loadDiagnostics]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@') || password.length < 6) {
      setAuthError(t.adminDashboard.validationCredentialsError);
      return;
    }

    setAuthLoading(true);
    try {
      const session = await adminService.staffLogin(trimmedEmail, password);
      setStaff(session.staff);
      setPassword('');
      const overviewData = await adminService.fetchAdminOverview(session.access_token);
      setOverview(overviewData);
      setSyncStatus(overviewData.sync_status);
      setBackendReachable(true);
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.code === 'UNAUTHORIZED') {
          setAuthError(t.adminDashboard.invalidCredentialsError);
        } else if (err.code === 'BACKEND_UNAVAILABLE' || err.statusCode === 503) {
          setAuthError(t.adminDashboard.cloudAuthUnavailableError);
        } else {
          setAuthError(err.message);
        }
      } else {
        setAuthError(t.adminDashboard.cloudAuthUnavailableError);
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    const token = adminService.getStoredToken();
    if (token) {
      try {
        await adminService.staffLogout(token);
      } catch {
        // Ignore logout network error; token is cleared locally in finally
      }
    }
    setStaff(null);
    setOverview(null);
    setSyncFeedback(null);
    setAuthError(null);
  };

  const handleSyncNow = async () => {
    const token = adminService.getStoredToken();
    if (!token) {
      setAuthError(t.adminDashboard.sessionExpiredError);
      setStaff(null);
      return;
    }
    setSyncRunning(true);
    setSyncFeedback(null);
    try {
      const result = await adminService.triggerSyncUpload(token);
      setSyncFeedback(result);
      setSyncStatus(result.status_snapshot);
      const overviewData = await adminService.fetchAdminOverview(token);
      setOverview(overviewData);
    } catch (err) {
      if (err instanceof ApiClientError && err.code === 'UNAUTHORIZED') {
        setStaff(null);
        setOverview(null);
        setAuthError(t.adminDashboard.sessionExpiredError);
      } else if (err instanceof ApiClientError) {
        setAuthError(err.message);
      }
    } finally {
      setSyncRunning(false);
    }
  };

  const formatTimestamp = (iso: string | null): string => {
    if (!iso) return t.adminDashboard.neverSyncedLabel;
    try {
      const locale = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
      return new Intl.DateTimeFormat(locale, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const cloudStatusText = !syncStatus
    ? t.adminDashboard.statusUnavailable
    : syncStatus.cloud_status === 'connected'
    ? t.adminDashboard.statusConnected
    : syncStatus.cloud_status === 'not_configured'
    ? t.adminDashboard.statusNotConfigured
    : t.adminDashboard.statusUnavailable;

  const canTriggerSync = staff?.role === 'admin' || staff?.role === 'healthcare_worker';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {/* Header & No-Patient-Login Affirmation */}
      <section className="kiosk-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1
              id="main-content"
              tabIndex={-1}
              className="text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              {t.adminDashboard.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-base text-slate-700">
              {t.adminDashboard.subtitle}
            </p>
          </div>

          <button
            type="button"
            disabled={loadingStatus}
            onClick={() => void loadDiagnostics()}
            className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-100 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${loadingStatus ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>
              {loadingStatus
                ? t.adminDashboard.refreshingLabel
                : t.adminDashboard.refreshStatusCta}
            </span>
          </button>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm font-semibold text-sky-950">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
          <span>{t.adminDashboard.noPatientLoginBanner}</span>
        </div>

        {/* Distinct Technical Status Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Local FastAPI Backend */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Server className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>{t.adminDashboard.backendCardTitle}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              {backendReachable ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
              )}
              <span className="text-lg font-bold text-slate-900">
                {backendReachable
                  ? t.adminDashboard.statusConnected
                  : t.adminDashboard.statusUnavailable}
              </span>
            </div>
          </div>

          {/* 2. Local SQLite Database */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Database className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>{t.adminDashboard.localDbCardTitle}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              {syncStatus?.local_db_status === 'connected' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-5 w-5 text-amber-700" aria-hidden="true" />
              )}
              <span className="text-lg font-bold text-slate-900">
                {syncStatus?.local_db_status === 'connected'
                  ? t.adminDashboard.statusConnected
                  : t.adminDashboard.statusUnavailable}
              </span>
            </div>
          </div>

          {/* 3. Supabase Cloud */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
              {syncStatus?.cloud_status === 'connected' ? (
                <Cloud className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              ) : (
                <CloudOff className="h-4 w-4 text-amber-700" aria-hidden="true" />
              )}
              <span>{t.adminDashboard.cloudCardTitle}</span>
            </div>
            <div className="mt-2 text-lg font-bold text-slate-900">{cloudStatusText}</div>
          </div>

          {/* 4. Sync Outbox Queue */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <UploadCloud className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>{t.adminDashboard.syncQueueCardTitle}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-slate-900">
              <span>
                {t.adminDashboard.pendingSyncLabel}:{' '}
                <strong>{syncStatus ? syncStatus.pending_count : '—'}</strong>
              </span>
              <span>
                {t.adminDashboard.failedSyncLabel}:{' '}
                <strong>{syncStatus ? syncStatus.failed_count : '—'}</strong>
              </span>
              <span>
                {t.adminDashboard.syncedCountLabel}:{' '}
                <strong>{syncStatus ? syncStatus.synced_count : '—'}</strong>
              </span>
            </div>
            <div className="mt-1.5 text-xs font-medium text-slate-600">
              {t.adminDashboard.lastSyncLabel}:{' '}
              {formatTimestamp(syncStatus?.last_successful_sync_at ?? null)}
            </div>
          </div>
        </div>
      </section>

      {/* Staff Authentication & Protected Management Section */}
      <section className="kiosk-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {t.adminDashboard.staffAuthTitle}
              </h2>
              <p className="mt-1 text-base text-slate-700">{t.adminDashboard.staffAuthSubtitle}</p>
            </div>
          </div>

          {staff && (
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{t.adminDashboard.signOutCta}</span>
            </button>
          )}
        </div>

        {authError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-sm font-bold text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
            <span>{authError}</span>
          </div>
        )}

        {!staff ? (
          <form onSubmit={handleLogin} noValidate className="mt-6 max-w-lg space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${formId}-email`} className="text-base font-bold text-slate-900">
                {t.adminDashboard.emailLabel}
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="kiosk-touch-target w-full rounded-xl border-2 border-slate-400 bg-white px-4 py-3 text-slate-900"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${formId}-password`} className="text-base font-bold text-slate-900">
                {t.adminDashboard.passwordLabel}
              </label>
              <div className="flex gap-2">
                <input
                  id={`${formId}-password`}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="kiosk-touch-target flex-1 rounded-xl border-2 border-slate-400 bg-white px-4 py-3 text-slate-900"
                />
                <button
                  type="button"
                  aria-pressed={showPassword}
                  aria-label={
                    showPassword
                      ? t.adminDashboard.hidePasswordLabel
                      : t.adminDashboard.showPasswordLabel
                  }
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="kiosk-touch-target inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-4 text-slate-800 hover:bg-slate-100"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white hover:bg-teal-800 disabled:opacity-60"
            >
              {authLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : (
                <LogIn className="h-5 w-5" aria-hidden="true" />
              )}
              <span>
                {authLoading ? t.adminDashboard.signingInLabel : t.adminDashboard.signInCta}
              </span>
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div>
                <div className="text-sm font-semibold text-emerald-900">
                  {t.adminDashboard.signedInAsLabel}
                </div>
                <div className="text-lg font-bold text-slate-900">
                  {staff.full_name} · {t.adminDashboard.roles[staff.role]}
                </div>
                <div className="text-sm text-slate-700">
                  {t.adminDashboard.facilityLabel}:{' '}
                  <span className="font-mono font-semibold">
                    {staff.facility_id ?? t.adminDashboard.globalScopeLabel}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center">
                <div className="text-xs font-bold text-slate-600 uppercase">
                  {t.adminDashboard.totalPatientsLabel}
                </div>
                <div className="text-2xl font-bold text-teal-900">
                  {overview ? overview.total_patients : '—'}
                </div>
              </div>
            </div>

            {/* Role-Scoped Cloud Sync Control */}
            <div>
              {canTriggerSync ? (
                <button
                  type="button"
                  disabled={syncRunning}
                  onClick={() => void handleSyncNow()}
                  className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white hover:bg-teal-800 disabled:opacity-60"
                >
                  {syncRunning ? (
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  ) : (
                    <UploadCloud className="h-5 w-5" aria-hidden="true" />
                  )}
                  <span>
                    {syncRunning ? t.adminDashboard.syncingNowLabel : t.adminDashboard.syncNowCta}
                  </span>
                </button>
              ) : (
                <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700">
                  {t.adminDashboard.doctorSyncNotice}
                </p>
              )}

              {syncFeedback && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border p-4 text-sm font-semibold ${
                    syncFeedback.cloud_reachable
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-300 bg-amber-50 text-amber-950'
                  }`}
                >
                  {syncFeedback.message}
                </div>
              )}
            </div>

            {/* Recent PII-Free Audit Log Table (Administrator Only) */}
            {staff.role === 'admin' && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-start text-sm">
                  <caption className="mb-2 text-start text-base font-bold text-slate-900">
                    {t.adminDashboard.auditLogsTitle}
                  </caption>
                  <thead>
                    <tr className="border-b-2 border-slate-200 bg-slate-50 text-slate-800">
                      <th scope="col" className="px-3 py-2.5 text-start font-bold">
                        {t.adminDashboard.auditActionCol}
                      </th>
                      <th scope="col" className="px-3 py-2.5 text-start font-bold">
                        {t.adminDashboard.auditRoleCol}
                      </th>
                      <th scope="col" className="px-3 py-2.5 text-start font-bold">
                        {t.adminDashboard.auditResourceCol}
                      </th>
                      <th scope="col" className="px-3 py-2.5 text-start font-bold">
                        {t.adminDashboard.auditTimeCol}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {overview && overview.recent_audit_logs.length > 0 ? (
                      overview.recent_audit_logs.map((entry) => (
                        <tr key={entry.id} className="border-b border-slate-200">
                          <td className="px-3 py-2.5 font-mono font-semibold text-slate-900">
                            {entry.action}
                          </td>
                          <td className="px-3 py-2.5 text-slate-700">{entry.staff_role ?? 'system'}</td>
                          <td className="px-3 py-2.5 font-mono text-xs text-slate-700">
                            {entry.resource_type}
                            {entry.resource_id ? ` (${entry.resource_id})` : ''}
                          </td>
                          <td className="px-3 py-2.5 text-slate-700">
                            {formatTimestamp(entry.timestamp)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-3 py-4 text-slate-600">
                          {t.adminDashboard.noAuditLogsLabel}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
            <StaffKioskSetupPanel
              onOpenClassicScreens={() => {
                setClassicStepMode(true);
                setActiveScreen('welcome');
              }}
            />
            {adminService.getStoredToken() && (
              <PublicHealthOpsPanel token={adminService.getStoredToken()!} />
            )}
            <StaffSymptomReviewPanel />
            <PatientHealthRecordScreen staffRole={staff.role} />
          </div>
        )}
      </section>
    </motion.div>
  );
};
