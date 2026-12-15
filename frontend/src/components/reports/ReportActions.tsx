import React from 'react';
import { ArrowLeft, Download, FileCode, Printer, RefreshCw } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { ScreeningReportOut } from '../../types/reports';

interface ReportActionsProps {
  report: ScreeningReportOut;
  refreshing?: boolean;
  onRefresh?: () => void;
  onBackToDashboard?: () => void;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function triggerBlobDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const ReportActions: React.FC<ReportActionsProps> = ({
  report,
  refreshing = false,
  onRefresh,
  onBackToDashboard,
}) => {
  const { t } = useKiosk();

  const handleDownloadJson = () => {
    const sanitized = {
      ...report,
      session_access_token: undefined,
    };
    triggerBlobDownload(
      `${report.report_code.toLowerCase()}.json`,
      JSON.stringify(sanitized, null, 2),
      'application/json;charset=utf-8'
    );
  };

  const handleDownloadHtml = () => {
    const html = `<!DOCTYPE html>
<html lang="${escapeHtml(report.patient_info.preferred_language)}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(report.report_code)} — AarogyaPod Screening Report</title>
<style>
@page { size: A4; margin: 14mm; }
body { font-family: system-ui, sans-serif; color: #0f172a; line-height: 1.45; margin: 0; padding: 16px; }
.box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; margin-bottom: 12px; }
.warn { border: 2px solid #d97706; background: #fffbeb; }
</style>
</head>
<body>
<h1>${escapeHtml(t.screeningReport.screenTitle)} (${escapeHtml(report.report_code)})</h1>
<div class="box warn"><strong>${escapeHtml(t.screeningReport.disclaimerTitle)}:</strong> ${escapeHtml(t.screeningReport.medicalDisclaimer)}</div>
<div class="box"><h2>${escapeHtml(t.screeningReport.sections.patientTitle)}</h2><p>${escapeHtml(report.patient_info.full_name)} (${escapeHtml(report.patient_info.patient_code)}) — ${escapeHtml(report.patient_info.village_location)}</p></div>
<div class="box"><h2>${escapeHtml(t.screeningReport.sections.preliminaryTitle)}</h2><p>${escapeHtml(t.symptomAssessment.riskLabels[report.preliminary_result.preliminary_classification])}</p><p>${escapeHtml(report.preliminary_result.recommended_next_step)}</p></div>
</body>
</html>`;
    triggerBlobDownload(
      `${report.report_code.toLowerCase()}.html`,
      html,
      'text/html;charset=utf-8'
    );
  };

  const handlePrintOrSavePdf = () => {
    const prevTitle = document.title;
    document.title = `${report.report_code} — AarogyaPod Screening Report`;
    window.print();
    window.setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  return (
    <div className="print-hidden flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <button
        type="button"
        onClick={handlePrintOrSavePdf}
        className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>{t.screeningReport.printReportCta}</span>
      </button>

      <button
        type="button"
        onClick={handleDownloadJson}
        className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{t.screeningReport.downloadJsonCta}</span>
      </button>

      <button
        type="button"
        onClick={handleDownloadHtml}
        className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
      >
        <FileCode className="h-4 w-4" aria-hidden="true" />
        <span>{t.screeningReport.downloadHtmlCta}</span>
      </button>

      {onRefresh && (
        <button
          type="button"
          disabled={refreshing}
          onClick={onRefresh}
          className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{t.screeningReport.refreshReportCta}</span>
        </button>
      )}

      {onBackToDashboard && (
        <button
          type="button"
          onClick={onBackToDashboard}
          className="kiosk-touch-target inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.screeningReport.backToDashboardCta}</span>
        </button>
      )}
    </div>
  );
};
