import React from 'react';
import {
  Activity,
  AlertTriangle,
  Apple,
  CalendarClock,
  CheckCircle2,
  HeartHandshake,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { CareGuidancePlan, HealthIndicatorItem } from '../../types/symptoms';

interface ActionableGuidanceSectionProps {
  plan: CareGuidancePlan;
  onSpeakAdvice?: (text: string) => void;
}

const SECTION_LABELS = {
  en: {
    title: 'Personalized Health & Care Guidance',
    readAloud: 'Read Advice Aloud',
    summary: 'Patient Health Summary',
    indicators: 'Health Indicator Analysis',
    dos: 'What You Can Do Now (Immediate Care)',
    nutrition: 'Nutrition & Hydration Guidance',
    wellness: 'Precautions, Hygiene, Activity & Sleep',
    warnings: 'Warning Signs — Go to PHC / Hospital Immediately If:',
    referral: 'Referral Guidance (Where & When to Seek Help)',
    followUp: 'Follow-Up Plan',
    doctorQs: 'Questions to Ask the Health Worker / Doctor',
    aiBadge: 'Dynamic AI + Clinical KB',
    kbBadge: 'Offline Clinical KB',
  },
  kn: {
    title: 'ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಆರೈಕೆ ಮಾರ್ಗದರ್ಶನ',
    readAloud: 'ಸಲಹೆಯನ್ನು ಕೇಳಿ',
    summary: 'ರೋಗಿಯ ಆರೋಗ್ಯ ಸಾರಾಂಶ',
    indicators: 'ಆರೋಗ್ಯ ಸೂಚಕಗಳ ವಿಶ್ಲೇಷಣೆ',
    dos: 'ಈಗ ನೀವು ಮಾಡಬಹುದಾದ ಆರೈಕೆ',
    nutrition: 'ಆಹಾರ ಮತ್ತು ನೀರು (ಪೋಷಣೆ) ಮಾರ್ಗದರ್ಶನ',
    wellness: 'ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು, ಸ್ವಚ್ಛತೆ, ವಿಶ್ರಾಂತಿ ಮತ್ತು ನಿದ್ರೆ',
    warnings: 'ಎಚ್ಚರಿಕೆ ಲಕ್ಷಣಗಳು — ತಕ್ಷಣ ಪಿಎಚ್‌ಸಿ / ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ:',
    referral: 'ವೈದ್ಯಕೀಯ ಸಹಾಯ ಮಾರ್ಗದರ್ಶನ',
    followUp: 'ಮುಂದಿನ ತಪಾಸಣೆ ಯೋಜನೆ',
    doctorQs: 'ವೈದ್ಯರನ್ನು ಕೇಳಬೇಕಾದ ಪ್ರಶ್ನೆಗಳು',
    aiBadge: 'ಡೈನಾಮಿಕ್ AI + ಕ್ಲಿನಿಕಲ್ KB',
    kbBadge: 'ಆಫ್‌ಲೈನ್ ಕ್ಲಿನಿಕಲ್ KB',
  },
  hi: {
    title: 'व्यक्तिगत स्वास्थ्य एवं देखभाल मार्गदर्शन',
    readAloud: 'सलाह सुनें',
    summary: 'रोगी स्वास्थ्य सारांश',
    indicators: 'स्वास्थ्य संकेतक विश्लेषण',
    dos: 'अभी आप क्या कर सकते हैं (तत्काल देखभाल)',
    nutrition: 'पोषण और पानी (हाइड्रेशन) मार्गदर्शन',
    wellness: 'सावधानियां, स्वच्छता, आराम और नींद',
    warnings: 'चेतावनी संकेत — तुरंत पीएचसी / अस्पताल जाएं यदि:',
    referral: 'रेफरल मार्गदर्शन (कहाँ और कब मदद लें)',
    followUp: 'फॉलो-अप योजना',
    doctorQs: 'स्वास्थ्य कर्मी / डॉक्टर से पूछने वाले प्रश्न',
    aiBadge: 'डायनामिक AI + क्लिनिकल KB',
    kbBadge: 'ऑफलाइन क्लिनिकल KB',
  },
} as const;

function indicatorBadgeClass(status: HealthIndicatorItem['status']): string {
  switch (status) {
    case 'critical':
      return 'border-red-400 bg-red-50 text-red-950';
    case 'elevated':
    case 'low':
      return 'border-amber-400 bg-amber-50 text-amber-950';
    case 'normal':
      return 'border-emerald-400 bg-emerald-50 text-emerald-950';
    default:
      return 'border-slate-300 bg-slate-50 text-slate-700';
  }
}

export const ActionableGuidanceSection: React.FC<ActionableGuidanceSectionProps> = ({
  plan,
  onSpeakAdvice,
}) => {
  const { language } = useKiosk();
  const labels = SECTION_LABELS[language] ?? SECTION_LABELS.en;

  return (
    <section
      aria-label={labels.title}
      className="report-print-card space-y-5 rounded-3xl border-2 border-teal-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2.5">
          <HeartHandshake className="h-6 w-6 text-teal-700" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">{labels.title}</h2>
            <p className="text-xs font-semibold text-teal-800">{plan.risk_and_urgency_label}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {plan.guidance_source === 'ollama_rag'
                ? `${labels.aiBadge}${plan.model_used ? ` (${plan.model_used})` : ''}`
                : labels.kbBadge}
            </span>
          </span>

          {onSpeakAdvice && (
            <button
              type="button"
              onClick={() => onSpeakAdvice(plan.spoken_summary)}
              className="print-hidden kiosk-touch-target inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{labels.readAloud}</span>
            </button>
          )}
        </div>
      </div>

      {/* 1. Patient Health Summary & 2. Health Indicator Analysis */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5">
          <div className="text-xs font-bold uppercase text-slate-600">{labels.summary}</div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">
            {plan.patient_health_summary}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:col-span-7">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-slate-600">
            <Activity className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>{labels.indicators}</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {plan.health_indicators.map((ind, idx) => (
              <div
                key={`${ind.metric}-${idx}`}
                className={`rounded-xl border px-3 py-2 text-xs ${indicatorBadgeClass(ind.status)}`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>{ind.label}</span>
                  <span>{ind.value_display}</span>
                </div>
                <div className="mt-0.5 text-[11px] opacity-90">{ind.threshold_note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4, 5, 6. Actionable Do's, Nutrition & Hydration, Wellness & Precautions */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-950">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>{labels.dos}</span>
          </div>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-emerald-950">
            {plan.immediate_recommendations.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-sky-950">
            <Apple className="h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
            <span>{labels.nutrition}</span>
          </div>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-sky-950">
            {plan.nutrition_and_hydration.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 p-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-950">
            <ShieldAlert className="h-5 w-5 shrink-0 text-indigo-700" aria-hidden="true" />
            <span>{labels.wellness}</span>
          </div>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-indigo-950">
            {plan.wellness_and_precautions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 7. Warning Signs */}
      <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-4">
        <div className="flex items-center gap-2 text-sm font-extrabold text-red-950">
          <AlertTriangle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <span>{labels.warnings}</span>
        </div>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {plan.warning_signs.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm font-semibold text-red-950">
              <span aria-hidden="true">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 8, 9, 10. Referral, Follow-up, Doctor Questions */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-4">
          <div className="text-xs font-bold uppercase text-amber-900">{labels.referral}</div>
          <p className="mt-1.5 text-sm font-semibold text-amber-950">{plan.referral_guidance}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-700">
            <CalendarClock className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>{labels.followUp}</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-slate-900">{plan.follow_up_plan}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-700">
            <MessageSquareText className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>{labels.doctorQs}</span>
          </div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs font-medium text-slate-800">
            {plan.questions_for_doctor.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
