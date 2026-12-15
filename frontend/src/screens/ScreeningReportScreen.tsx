import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ClipboardList, FileText, Loader2 } from 'lucide-react';
import { useKiosk } from '../context/KioskContext';
import { ApiClientError } from '../services/apiClient';
import { reportService } from '../services/reportService';
import { careGuidanceService } from '../services/careGuidanceService';
import { DoctorCareGuidanceOut } from '../types/careGuidance';
import { PatientReportHeader } from '../components/reports/PatientReportHeader';
import { ReportDisclaimer } from '../components/reports/ReportDisclaimer';
import { PatientInformationSection } from '../components/reports/PatientInformationSection';
import { VitalMeasurementsSection } from '../components/reports/VitalMeasurementsSection';
import { SymptomSummarySection } from '../components/reports/SymptomSummarySection';
import { PreliminaryResultSection } from '../components/reports/PreliminaryResultSection';
import { ActionableGuidanceSection } from '../components/reports/ActionableGuidanceSection';
import { PatientSlipAndSoapSection } from '../components/reports/PatientSlipAndSoapSection';
import { PrintableScreeningReport } from '../components/reports/PrintableScreeningReport';
import { usePrintMode } from '../hooks/usePrintMode';
import { HealthcareReviewSection } from '../components/reports/HealthcareReviewSection';
import { DoctorCareGuidanceSection } from '../components/reports/DoctorCareGuidanceSection';
import { ReportActions } from '../components/reports/ReportActions';

export const ScreeningReportScreen: React.FC = () => {
  const {
    t,
    activePatient,
    setActiveScreen,
    lastSymptomAssessment,
    lastScreeningReport,
    setLastScreeningReport,
  } = useKiosk();

  const [generating, setGenerating] = useState<boolean>(false);
  const isPrinting = usePrintMode();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [incompleteError, setIncompleteError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [careGuidances, setCareGuidances] = useState<DoctorCareGuidanceOut[]>([]);

  const sessionAssessment =
    lastSymptomAssessment &&
    activePatient &&
    lastSymptomAssessment.patient_id === activePatient.id
      ? lastSymptomAssessment
      : null;

  const activeReport =
    lastScreeningReport && activePatient && lastScreeningReport.patient_id === activePatient.id
      ? lastScreeningReport
      : null;

  const handleGenerate = useCallback(async () => {
    if (!activePatient) return;
    setGenerating(true);
    setErrorMsg(null);
    setIncompleteError(false);

    try {
      const generated = await reportService.generateReport({
        patient_id: activePatient.id,
        symptom_assessment_id: sessionAssessment?.assessment_id ?? null,
        submission_key: sessionAssessment
          ? `rpt-${sessionAssessment.assessment_id}`
          : undefined,
        voice_confirmed_used: false,
      });
      setLastScreeningReport(generated);
    } catch (err) {
      if (err instanceof ApiClientError && err.statusCode === 422) {
        setIncompleteError(true);
      } else {
        setErrorMsg(t.screeningReport.backendError);
      }
    } finally {
      setGenerating(false);
    }
  }, [activePatient, sessionAssessment, setLastScreeningReport, t.screeningReport.backendError]);

  useEffect(() => {
    if (activePatient && sessionAssessment && !activeReport && !generating && !errorMsg) {
      void handleGenerate();
    }
  }, [activePatient, sessionAssessment, activeReport, generating, errorMsg, handleGenerate]);

  const handleRefresh = async () => {
    if (!activeReport) return;
    setRefreshing(true);
    setErrorMsg(null);
    try {
      const updated = await reportService.getReportById(activeReport.report_id, {
        sessionToken: activeReport.session_access_token,
      });
      setLastScreeningReport({
        ...updated,
        session_access_token:
          updated.session_access_token ?? activeReport.session_access_token,
      });
    } catch {
      setErrorMsg(t.screeningReport.backendError);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!activeReport) {
      setCareGuidances([]);
      return;
    }
    let cancelled = false;
    void careGuidanceService
      .listApprovedForReport(activeReport.report_id, {
        sessionToken: activeReport.session_access_token,
      })
      .then((list) => {
        if (!cancelled) setCareGuidances(list);
      })
      .catch(() => {
        if (!cancelled) setCareGuidances([]);
      });
    return () => {
      cancelled = true;
    };
  }, [activeReport]);

  if (!activePatient) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="space-y-6"
      >
        <section className="kiosk-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h1
            id="main-content"
            tabIndex={-1}
            className="text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            {t.screeningReport.noPatientTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700">
            {t.screeningReport.noPatientBody}
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setActiveScreen('registration')}
              className="kiosk-touch-target inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-4 text-base font-bold text-white shadow-sm hover:bg-teal-800"
            >
              <span>{t.screeningReport.goToRegistrationCta}</span>
            </button>
          </div>
        </section>
      </motion.div>
    );
  }

  if (generating && !activeReport) {
    return (
      <div className="kiosk-card flex flex-col items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white p-10 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-teal-700" aria-hidden="true" />
        <p className="text-lg font-bold text-slate-900">{t.screeningReport.generatingLabel}</p>
      </div>
    );
  }

  if (!activeReport) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="space-y-6"
      >
        <section className="kiosk-card rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h1
            id="main-content"
            tabIndex={-1}
            className="text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            {incompleteError || !sessionAssessment
              ? t.screeningReport.incompleteSessionTitle
              : t.screeningReport.screenTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700">
            {t.screeningReport.incompleteSessionBody}
          </p>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-900"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveScreen('symptoms')}
              className="kiosk-touch-target inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-teal-800"
            >
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
              <span>{t.screeningReport.goToSymptomsCta}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleGenerate()}
              className="kiosk-touch-target inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-5 py-3.5 text-base font-bold text-slate-900 hover:bg-slate-100"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
              <span>{t.screeningReport.generateReportCta}</span>
            </button>
          </div>
        </section>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="report-print-root space-y-5"
    >
      <ReportActions
        report={activeReport}
        refreshing={refreshing}
        onRefresh={() => void handleRefresh()}
        onBackToDashboard={() => setActiveScreen('dashboard')}
      />

      {errorMsg && (
        <div
          role="alert"
          className="print-hidden rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-900"
        >
          {errorMsg}
        </div>
      )}

      <div className="print:hidden space-y-6">
        <PatientReportHeader report={activeReport} />
        <ReportDisclaimer validationStatus={activeReport.preliminary_result.rule_validation_status} />
        <PatientInformationSection patientInfo={activeReport.patient_info} />
        <VitalMeasurementsSection vitals={activeReport.vital_measurements} />
        <SymptomSummarySection symptoms={activeReport.symptom_summary} />
        <PatientSlipAndSoapSection report={activeReport} />
        {activeReport.preliminary_result.care_guidance_plan && (
          <ActionableGuidanceSection plan={activeReport.preliminary_result.care_guidance_plan} />
        )}
        <PreliminaryResultSection result={activeReport.preliminary_result} />
        <HealthcareReviewSection review={activeReport.healthcare_review} />
        <DoctorCareGuidanceSection guidances={careGuidances} />
      </div>

      {isPrinting && (
        <PrintableScreeningReport report={activeReport} careGuidances={careGuidances} />
      )}
    </motion.div>
  );
};
