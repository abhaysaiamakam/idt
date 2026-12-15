import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CheckCircle2,
  ClipboardList,
  PhoneCall,
  Printer,
  QrCode,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { publicHealthService } from '../../services/publicHealthService';
import { DoctorSoapNoteOut, TrafficLightTier } from '../../types/publicHealth';
import { ScreeningReportOut } from '../../types/reports';

interface PatientSlipAndSoapSectionProps {
  report: ScreeningReportOut;
}

function tierStyles(tier: TrafficLightTier): {
  banner: string;
  dot: string;
  badgeText: string;
} {
  if (tier === 'RED') {
    return {
      banner: 'border-red-500 bg-red-50 text-red-950',
      dot: 'bg-red-600',
      badgeText: 'RED — URGENT REFERRAL',
    };
  }
  if (tier === 'YELLOW') {
    return {
      banner: 'border-amber-500 bg-amber-50 text-amber-950',
      dot: 'bg-amber-500',
      badgeText: 'YELLOW — VISIT PHC WITHIN 48 HRS',
    };
  }
  return {
    banner: 'border-emerald-500 bg-emerald-50 text-emerald-950',
    dot: 'bg-emerald-600',
    badgeText: 'GREEN — NORMAL / ROUTINE CARE',
  };
}

export const PatientSlipAndSoapSection: React.FC<PatientSlipAndSoapSectionProps> = ({ report }) => {
  const [soap, setSoap] = useState<DoctorSoapNoteOut | null>(null);
  const [queueBusy, setQueueBusy] = useState(false);
  const [queued, setQueued] = useState(false);

  useEffect(() => {
    let active = true;
    void publicHealthService
      .getReportSoap(report.report_id, { sessionToken: report.session_access_token })
      .then((data) => {
        if (!active) return;
        setSoap(data);
        setQueued(data.teleconsult_queued);
      })
      .catch(() => {
        // Non-blocking if backend mock doesn't implement /soap in legacy unit tests
      });
    return () => {
      active = false;
    };
  }, [report.report_id, report.session_access_token]);

  if (!soap) {
    return null;
  }

  const styles = tierStyles(soap.traffic_light);
  const carePlan = report.preliminary_result.care_guidance_plan;
  const slipTips = [
    ...(carePlan?.immediate_recommendations.slice(0, 2) ?? []),
    ...(carePlan?.warning_signs.slice(0, 1) ?? []),
  ];

  const handlePrintThermalSlip = () => {
    const win = window.open('', '_blank', 'width=360,height=640');
    if (!win) {
      window.print();
      return;
    }
    const tipsHtml = slipTips.map((tip) => `<li>${tip}</li>`).join('');
    win.document.write(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>AarogyaPod Slip ${soap.report_code}</title>
<style>
  body { font-family: monospace; width: 76mm; margin: 4mm auto; color: #111; font-size: 11px; }
  .center { text-align: center; }
  .box { border: 2px solid #000; padding: 6px; margin: 6px 0; font-weight: bold; text-align: center; }
  hr { border: none; border-top: 1px dashed #444; margin: 6px 0; }
  ul { padding-left: 14px; margin: 4px 0; }
</style>
</head>
<body>
  <div class="center">
    <strong>AAROGYAPOD HEALTH SLIP</strong><br/>
    ${soap.report_code} | ${soap.patient_code}
  </div>
  <div class="box">${styles.badgeText}</div>
  <div><strong>Name:</strong> ${soap.patient_name} (${soap.age_years ?? 'N/A'}y, ${soap.gender})</div>
  <div><strong>Village:</strong> ${soap.village_location}</div>
  <hr/>
  <div><strong>Vitals:</strong><br/>${soap.objective_vitals}</div>
  <hr/>
  <div><strong>Advice (Preliminary, Non-Diagnostic):</strong>
    <ul>${tipsHtml || `<li>${soap.plan_and_referral}</li>`}</ul>
  </div>
  <hr/>
  <div class="center">
    <small>Offline QR Payload:</small><br/>
    <small style="word-break:break-all;">${soap.offline_qr_payload}</small>
  </div>
</body>
</html>`);
    win.document.close();
    win.focus();
    win.print();
  };

  const handlePushTeleconsult = async () => {
    setQueueBusy(true);
    try {
      await publicHealthService.pushToTeleconsult(report.report_id, {
        sessionToken: report.session_access_token,
      });
      setQueued(true);
    } catch {
      // ignore
    } finally {
      setQueueBusy(false);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* 1. Patient Thermal Slip + Offline Scannable QR Code */}
      <section className="rounded-3xl border-2 border-slate-300 bg-white p-5 shadow-sm lg:col-span-5">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              Patient Thermal Slip & Offline QR
            </h3>
          </div>
          <button
            type="button"
            onClick={handlePrintThermalSlip}
            className="print-hidden kiosk-touch-target inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print 80mm Slip</span>
          </button>
        </div>

        <div className={`mt-4 flex items-center gap-3 rounded-2xl border-2 p-3.5 ${styles.banner}`}>
          <span className={`h-4 w-4 shrink-0 rounded-full ${styles.dot}`} aria-hidden="true" />
          <div>
            <div className="text-xs font-extrabold tracking-wide">{styles.badgeText}</div>
            <div className="text-xs font-medium">{soap.traffic_light_label}</div>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
            <QRCodeSVG value={soap.offline_qr_payload} size={132} level="M" />
            <div className="mt-1.5 text-center font-mono text-[10px] font-bold text-slate-600">
              SCAN OFFLINE AT PHC
            </div>
          </div>

          <div className="flex-1 space-y-2 text-xs text-slate-800">
            <div>
              <span className="font-bold">Patient:</span> {soap.patient_name} ({soap.patient_code})
            </div>
            <div>
              <span className="font-bold">Vitals:</span> {soap.objective_vitals}
            </div>
            {slipTips.length > 0 && (
              <div>
                <div className="font-bold text-slate-900">Home Care & Watchlist:</div>
                <ul className="mt-1 list-disc space-y-1 pl-4">
                  {slipTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. PHC Doctor 1-Page SOAP Brief + Teleconsult Handoff */}
      <section className="rounded-3xl border-2 border-teal-200 bg-white p-5 shadow-sm lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h3 className="text-base font-extrabold text-slate-900">
              PHC Doctor 10-Second SOAP Brief
            </h3>
          </div>

          {soap.traffic_light !== 'GREEN' && (
            <button
              type="button"
              disabled={queued || queueBusy}
              onClick={() => void handlePushTeleconsult()}
              className={`print-hidden kiosk-touch-target inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                queued
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-teal-700 text-white hover:bg-teal-800'
              }`}
            >
              {queued ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Queued for Teleconsult</span>
                </>
              ) : (
                <>
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>{queueBusy ? 'Queuing...' : 'Push to Teleconsult Queue'}</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="mt-4 space-y-3 text-xs sm:text-sm">
          <div className="rounded-xl bg-slate-50 p-3">
            <span className="font-extrabold text-teal-900">S (Subjective): </span>
            <span className="text-slate-800">{soap.subjective}</span>
          </div>

          <div className="rounded-xl bg-slate-50 p-3">
            <div className="font-extrabold text-teal-900">O (Objective & Baseline Trend):</div>
            <div className="mt-1 text-slate-800">{soap.objective_vitals}</div>
            {soap.baseline_comparisons.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {soap.baseline_comparisons.map((b, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800"
                  >
                    <TrendingUp className="h-3 w-3 text-teal-700" aria-hidden="true" />
                    <span>
                      {b.metric}: {b.current_value} ({b.delta_note})
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl bg-amber-50/70 p-3">
            <div className="font-extrabold text-amber-950">
              A (Preliminary Clinical Highlights — Non-Diagnostic):
            </div>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-amber-950">
              {soap.preliminary_clinical_highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="font-extrabold text-teal-900">P (Plan & Referral):</div>
              <p className="mt-1 text-slate-800">{soap.plan_and_referral}</p>
            </div>
            <div className="rounded-xl bg-sky-50/70 p-3">
              <div className="flex items-center gap-1.5 font-extrabold text-sky-950">
                <ClipboardList className="h-4 w-4 text-sky-700" aria-hidden="true" />
                <span>PHC Supply / Test Readiness:</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {soap.phc_supply_readiness.map((sup, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-sky-900 ring-1 ring-sky-200"
                  >
                    {sup}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
