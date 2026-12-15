import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useKiosk } from '../../context/KioskContext';
import { publicHealthService } from '../../services/publicHealthService';
import { DoctorCareGuidanceOut } from '../../types/careGuidance';
import { DoctorSoapNoteOut } from '../../types/publicHealth';
import { MeasurementClassification, ScreeningReportOut } from '../../types/reports';

interface PrintableScreeningReportProps {
  report: ScreeningReportOut;
  careGuidances: DoctorCareGuidanceOut[];
}

function formatClassificationBadge(classification: MeasurementClassification): string {
  switch (classification) {
    case 'REAL':
      return 'REAL MEASUREMENT';
    case 'SIMULATED':
      return 'SIMULATED (Software Demo)';
    case 'INVALID':
      return 'INVALID OR REPEAT REQUIRED';
    default:
      return 'UNAVAILABLE';
  }
}

function formatRiskBorder(risk: string): string {
  if (risk === 'emergency_attention') return 'border-red-700 bg-red-50 text-red-950';
  if (risk === 'urgent_medical_review') return 'border-amber-600 bg-amber-50 text-amber-950';
  if (risk === 'insufficient_information') return 'border-slate-500 bg-slate-100 text-slate-900';
  return 'border-teal-700 bg-teal-50 text-teal-950';
}

export const PrintableScreeningReport: React.FC<PrintableScreeningReportProps> = ({
  report,
  careGuidances,
}) => {
  const { t } = useKiosk();
  const [soap, setSoap] = useState<DoctorSoapNoteOut | null>(null);

  useEffect(() => {
    let active = true;
    void publicHealthService
      .getReportSoap(report.report_id, { sessionToken: report.session_access_token })
      .then((data) => {
        if (active) setSoap(data);
      })
      .catch(() => {
        if (active) setSoap(null);
      });
    return () => {
      active = false;
    };
  }, [report.report_id, report.session_access_token]);

  const carePlan = report.preliminary_result.care_guidance_plan;
  const p = report.patient_info;
  const v = report.vital_measurements;
  const s = report.symptom_summary;
  const r = report.preliminary_result;
  const rev = report.healthcare_review;

  const fallbackQrPayload = JSON.stringify({
    v: 1,
    code: p.patient_code,
    rpt: report.report_code,
    age: p.age_years,
    sex: p.gender,
    vlg: p.village_location,
    risk: r.preliminary_classification,
    sx: s.selected_categories.slice(0, 4),
    hr: v.heart_rate.value,
    spo2: v.spo2.value,
    temp: v.temperature.value,
    sim: v.overall_classification === 'SIMULATED',
  });

  const qrValue = soap?.offline_qr_payload || fallbackQrPayload;

  return (
    <article
      aria-label={`Printable PDF Report ${report.report_code}`}
      className="pdf-document hidden print:block bg-white text-slate-900"
    >
      {/* Running Header Identification (visible at top of Page 1 and styled cleanly) */}
      <header className="pdf-header border-b-2 border-teal-700 pb-3 mb-4 flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
            AarogyaPod — Rural Smart Health Station
          </div>
          <h1 className="mt-0.5 text-lg font-bold text-slate-900">
            Patient Preliminary Screening Report
          </h1>
          <div className="mt-1 text-xs text-slate-700">
            Report ID: <span className="font-mono font-bold">{report.report_code}</span> ·
            Assessment: <span className="font-mono">{s.symptom_assessment_id}</span>
          </div>
        </div>
        <div className="text-right text-xs text-slate-700">
          <div>
            <strong>Date:</strong> {p.screening_date}
          </div>
          <div>
            <strong>Time:</strong> {p.screening_time}
          </div>
          <div>
            <strong>Language:</strong> {p.preferred_language.toUpperCase()}
          </div>
          <div>
            <strong>Status:</strong> {report.report_status.replace(/_/g, ' ')}
          </div>
        </div>
      </header>

      {/* SECTION A — Patient and Screening Overview */}
      <section className="pdf-section mb-4">
        <div className="mb-3 rounded border border-amber-500 bg-amber-50 px-3 py-2 text-[11px] leading-snug text-amber-950">
          <strong>{t.screeningReport.disclaimerTitle}:</strong> {r.disclaimer} (
          {r.rule_validation_status} · Rule Set v{r.rule_set_version})
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 rounded border border-slate-300 bg-slate-50 p-3 text-xs">
            <h2 className="mb-1.5 text-xs font-bold uppercase tracking-wide text-teal-900">
              Section A — Patient & Screening Overview
            </h2>
            <table className="w-full text-xs">
              <tbody>
                <tr>
                  <td className="py-0.5 font-semibold text-slate-600">Patient Name:</td>
                  <td className="py-0.5 font-bold text-slate-900">{p.full_name}</td>
                </tr>
                <tr>
                  <td className="py-0.5 font-semibold text-slate-600">Patient ID:</td>
                  <td className="py-0.5 font-mono font-bold text-slate-900">{p.patient_code}</td>
                </tr>
                <tr>
                  <td className="py-0.5 font-semibold text-slate-600">Age / Sex:</td>
                  <td className="py-0.5 text-slate-900">
                    {p.age_years !== null ? `${p.age_years} yrs` : 'Not specified'} / {p.gender}
                  </td>
                </tr>
                <tr>
                  <td className="py-0.5 font-semibold text-slate-600">Village / Location:</td>
                  <td className="py-0.5 text-slate-900">{p.village_location}</td>
                </tr>
                <tr>
                  <td className="py-0.5 font-semibold text-slate-600">Reported Symptoms:</td>
                  <td className="py-0.5 text-slate-900">
                    {s.selected_categories.map((c) => c.replace(/_/g, ' ')).join(', ')} (
                    {s.duration_code.replace(/_/g, ' ')}, {s.severity.replace(/_/g, ' ')},{' '}
                    {s.progression.replace(/_/g, ' ')})
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={`col-span-5 rounded border-2 p-3 text-xs ${formatRiskBorder(r.preliminary_classification)}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider">
              Preliminary Screening Classification
            </div>
            <div className="mt-1 text-sm font-extrabold">
              {t.symptomAssessment.riskLabels[r.preliminary_classification]}
            </div>
            {soap && (
              <div className="mt-1 text-[11px] font-bold">
                Urgency Tier: {soap.traffic_light} — {soap.traffic_light_label}
              </div>
            )}
            <p className="mt-1.5 text-[11px] leading-snug">{r.recommended_next_step}</p>
          </div>
        </div>
      </section>

      {/* SECTION B — Patient Thermal Slip & Offline QR */}
      <section className="pdf-section pdf-avoid-break mb-4 rounded border border-slate-300 p-3">
        <h2 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
          Section B — Patient Thermal Slip & Offline Verification QR
        </h2>
        <div className="flex items-start gap-4">
          <div className="shrink-0 rounded border border-slate-300 bg-white p-2 text-center">
            <QRCodeSVG value={qrValue} size={96} level="M" />
            <div className="mt-1 font-mono text-[9px] font-bold text-slate-700">
              {p.patient_code}
            </div>
          </div>
          <div className="flex-1 text-xs leading-relaxed text-slate-800">
            <div>
              <strong>PHC Offline Summary:</strong> {p.full_name} ({p.patient_code}) ·{' '}
              {p.village_location} ·{' '}
              {soap ? `${soap.traffic_light} (${soap.traffic_light_label})` : r.preliminary_classification}
            </div>
            <div className="mt-1">
              <strong>Recorded Vitals:</strong>{' '}
              {soap?.objective_vitals ??
                `HR ${v.heart_rate.value ?? 'N/A'} bpm | SpO₂ ${v.spo2.value ?? 'N/A'}% | Temp ${v.temperature.value ?? 'N/A'}°C | BP ${v.blood_pressure.raw_status}`}
            </div>
            {s.free_text_description && (
              <div className="mt-1">
                <strong>Patient Notes / Q&A:</strong> {s.free_text_description}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION C — PHC Doctor 10-Second SOAP Brief */}
      <section className="pdf-section pdf-avoid-break mb-4 rounded border border-slate-300 p-3">
        <h2 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
          Section C — PHC Doctor 10-Second SOAP Brief
        </h2>
        {soap ? (
          <div className="space-y-1.5 text-xs text-slate-800">
            <div>
              <strong>S — Subjective:</strong> {soap.subjective}
            </div>
            <div>
              <strong>O — Objective & Baseline Trend:</strong> {soap.objective_vitals}
              {soap.baseline_comparisons.length > 0 && (
                <span>
                  {' '}
                  · Trends:{' '}
                  {soap.baseline_comparisons
                    .map((b) => `${b.metric}: ${b.current_value} (${b.delta_note})`)
                    .join('; ')}
                </span>
              )}
            </div>
            <div>
              <strong>A — Preliminary Clinical Highlights (Non-Diagnostic):</strong>
              <ul className="mt-0.5 list-disc pl-5">
                {soap.preliminary_clinical_highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>P — Plan & Referral:</strong> {soap.plan_and_referral}
              {soap.phc_supply_readiness.length > 0 && (
                <span> · PHC Supply Check: {soap.phc_supply_readiness.join(', ')}</span>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-1 text-xs text-slate-800">
            <div>
              <strong>S — Subjective:</strong>{' '}
              {s.selected_categories.map((c) => c.replace(/_/g, ' ')).join(', ')} (
              {s.duration_code.replace(/_/g, ' ')}, {s.severity.replace(/_/g, ' ')})
            </div>
            <div>
              <strong>O — Objective:</strong> HR {v.heart_rate.value ?? 'N/A'} bpm, SpO₂{' '}
              {v.spo2.value ?? 'N/A'}%, Temp {v.temperature.value ?? 'N/A'}°C ({v.overall_classification})
            </div>
            <div>
              <strong>A — Assessment:</strong> {r.explanation}
            </div>
            <div>
              <strong>P — Plan:</strong> {r.recommended_next_step}
            </div>
          </div>
        )}
      </section>

      {/* SECTION D — Personalized Health & Care Guidance */}
      {carePlan && (
        <section className="pdf-section mb-4 rounded border border-slate-300 p-3">
          <h2 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
            Section D — Personalized Health & Care Guidance ({carePlan.risk_and_urgency_label})
          </h2>

          <div className="mb-2.5 text-xs text-slate-800">
            <strong>1. Patient Health Summary:</strong> {carePlan.patient_health_summary}
          </div>

          {carePlan.health_indicators.length > 0 && (
            <div className="pdf-avoid-break mb-3">
              <div className="mb-1 text-xs font-bold text-slate-900">
                2. Health Indicator Analysis:
              </div>
              <table className="w-full border-collapse border border-slate-300 text-[11px]">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="border border-slate-300 px-2 py-1 text-left">Indicator</th>
                    <th className="border border-slate-300 px-2 py-1 text-left">Value</th>
                    <th className="border border-slate-300 px-2 py-1 text-left">Status</th>
                    <th className="border border-slate-300 px-2 py-1 text-left">Threshold Note</th>
                  </tr>
                </thead>
                <tbody>
                  {carePlan.health_indicators.map((ind, idx) => (
                    <tr key={idx}>
                      <td className="border border-slate-300 px-2 py-1 font-semibold">{ind.label}</td>
                      <td className="border border-slate-300 px-2 py-1">{ind.value_display}</td>
                      <td className="border border-slate-300 px-2 py-1 uppercase">{ind.status}</td>
                      <td className="border border-slate-300 px-2 py-1">{ind.threshold_note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="pdf-avoid-break rounded border border-slate-200 bg-slate-50 p-2.5">
              <div className="font-bold text-teal-900">3. What You Can Do Now</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {carePlan.immediate_recommendations.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pdf-avoid-break rounded border border-slate-200 bg-slate-50 p-2.5">
              <div className="font-bold text-teal-900">4. Nutrition & Hydration Guidance</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {carePlan.nutrition_and_hydration.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pdf-avoid-break rounded border border-slate-200 bg-slate-50 p-2.5">
              <div className="font-bold text-teal-900">
                5. Precautions, Hygiene, Activity & Sleep
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                {carePlan.wellness_and_precautions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pdf-avoid-break rounded border border-red-300 bg-red-50/50 p-2.5">
              <div className="font-bold text-red-900">6. Warning Signs (Immediate Care)</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-red-950">
                {carePlan.warning_signs.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pdf-avoid-break mt-2.5 grid grid-cols-3 gap-3 text-xs">
            <div className="rounded border border-slate-200 p-2">
              <div className="font-bold text-slate-900">7. Referral Guidance</div>
              <p className="mt-0.5 text-slate-800">{carePlan.referral_guidance}</p>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <div className="font-bold text-slate-900">8. Follow-up Plan</div>
              <p className="mt-0.5 text-slate-800">{carePlan.follow_up_plan}</p>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <div className="font-bold text-slate-900">9. Questions for Doctor</div>
              <ul className="mt-0.5 list-disc pl-4 text-slate-800">
                {carePlan.questions_for_doctor.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* SECTION E — Preliminary Screening Result */}
      <section className="pdf-section pdf-avoid-break mb-4 rounded border border-slate-300 p-3">
        <h2 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
          Section E — Preliminary Screening Result & Rules Governance
        </h2>
        <div className="space-y-1.5 text-xs text-slate-800">
          <div>
            <strong>Preliminary Classification:</strong>{' '}
            {t.symptomAssessment.riskLabels[r.preliminary_classification]} ({r.rule_validation_status}{' '}
            · v{r.rule_set_version})
          </div>
          <div>
            <strong>Recommended Next Step:</strong> {r.recommended_next_step}
          </div>
          <div>
            <strong>Triggered Rules:</strong>{' '}
            {r.triggered_rules.map((rule) => `${rule.rule_id} (${rule.review_status})`).join(', ')}
          </div>
          <div>
            <strong>Screening Limitations:</strong>
            <ul className="mt-0.5 list-disc pl-5">
              {r.important_limitations.map((lim, i) => (
                <li key={i}>{lim}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION F — Vital Measurements */}
      <section className="pdf-section pdf-avoid-break mb-4 rounded border border-slate-300 p-3">
        <h2 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
          Section F — Vital Measurements (Overall: {formatClassificationBadge(v.overall_classification)})
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-[11px]">
          <thead className="bg-slate-100">
            <tr>
              <th className="border border-slate-300 px-2 py-1 text-left">Measurement</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Value & Unit</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Source Status</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Device / Source</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Heart Rate', m: v.heart_rate, val: v.heart_rate.value },
              { label: 'Blood Oxygen (SpO₂)', m: v.spo2, val: v.spo2.value },
              { label: 'Body Temperature', m: v.temperature, val: v.temperature.value },
            ].map(({ label, m, val }) => (
              <tr key={label}>
                <td className="border border-slate-300 px-2 py-1 font-semibold">{label}</td>
                <td className="border border-slate-300 px-2 py-1">
                  {val !== null ? `${val} ${m.unit}` : 'Unavailable'}
                </td>
                <td className="border border-slate-300 px-2 py-1 font-bold">
                  {formatClassificationBadge(m.classification)}
                </td>
                <td className="border border-slate-300 px-2 py-1 font-mono">
                  {m.device_id || m.source || '—'}
                </td>
                <td className="border border-slate-300 px-2 py-1">
                  {m.measured_at ? new Date(m.measured_at).toLocaleString() : '—'}
                </td>
              </tr>
            ))}
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-semibold">Blood Pressure</td>
              <td className="border border-slate-300 px-2 py-1">
                {v.blood_pressure.systolic !== null && v.blood_pressure.diastolic !== null
                  ? `${v.blood_pressure.systolic}/${v.blood_pressure.diastolic} ${v.blood_pressure.unit}`
                  : 'Not available'}
              </td>
              <td className="border border-slate-300 px-2 py-1 font-bold">
                {formatClassificationBadge(v.blood_pressure.classification)}
              </td>
              <td className="border border-slate-300 px-2 py-1 font-mono">
                {v.blood_pressure.device_id || v.blood_pressure.source || '—'}
              </td>
              <td className="border border-slate-300 px-2 py-1">
                {v.blood_pressure.measured_at
                  ? new Date(v.blood_pressure.measured_at).toLocaleString()
                  : '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* SECTION G & H — Healthcare Worker Review & Clinician-Approved Care Guidance */}
      <div className="grid grid-cols-2 gap-3">
        <section className="pdf-section pdf-avoid-break rounded border border-slate-300 p-3 text-xs">
          <h2 className="mb-1.5 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
            Section G — Healthcare Worker Review
          </h2>
          <div>
            <strong>Review Status:</strong> {rev.review_status.replace(/_/g, ' ')}
          </div>
          <div>
            <strong>Reviewer:</strong> {rev.reviewed_by_name || rev.reviewed_by_staff_id || 'Pending review'}
          </div>
          <div>
            <strong>Comments:</strong> {rev.review_note || 'Pending healthcare worker review.'}
          </div>
        </section>

        <section className="pdf-section pdf-avoid-break rounded border border-slate-300 p-3 text-xs">
          <h2 className="mb-1.5 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wide text-teal-900">
            Section H — Clinician-Approved Care Guidance
          </h2>
          {careGuidances.length > 0 ? (
            <ul className="space-y-1.5">
              {careGuidances.map((g) => (
                <li key={g.guidance_id}>
                  <div>
                    <strong>{g.clinician_name}:</strong> {g.approved_recommendation}
                  </div>
                  {g.medicine_name && (
                    <div className="text-[11px] text-slate-700">
                      Medication: {g.medicine_name}
                      {g.prescribed_dosage ? ` · ${g.prescribed_dosage}` : ''}
                      {g.prescribed_duration ? ` · ${g.prescribed_duration}` : ''}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-700">
              No clinician-approved care guidance or prescription has been recorded for this report yet.
            </p>
          )}
        </section>
      </div>
    </article>
  );
};
