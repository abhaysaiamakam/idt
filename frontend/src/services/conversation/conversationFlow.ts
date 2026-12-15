import { LanguageCode } from '../../types/kiosk';
import { FollowUpQuestionKey } from '../../types/symptoms';
import { ScreeningReportOut } from '../../types/reports';
import { TRANSLATIONS } from '../../i18n/translations';
import { ConversationStage, ConversationalIntakeDraft } from './conversationTypes';

export function buildStageRobotPrompt(
  stage: ConversationStage,
  language: LanguageCode,
  draft: ConversationalIntakeDraft,
  activeFollowUpKey?: FollowUpQuestionKey | null
): string {
  const t = TRANSLATIONS[language];
  const conv = t.voiceKiosk;

  switch (stage) {
    case 'IDLE':
      return conv.prompts.idle;
    case 'GREETING':
      return conv.prompts.greeting;
    case 'LANGUAGE_CHOICE':
      return conv.prompts.chooseLanguage;
    case 'SYMPTOM_DISCOVERY':
      return conv.prompts.askSymptoms;
    case 'SYMPTOM_CONFIRM': {
      const catLabels =
        draft.selectedCategories.length > 0
          ? draft.selectedCategories.map((c) => t.symptomAssessment.categories[c]).join(', ')
          : draft.freeTextDescription;
      return conv.prompts.confirmSymptomsTemplate.replace('{summary}', catLabels);
    }
    case 'FOLLOWUP_DURATION':
      return t.voiceAssistant.stepSpokenPrompts.duration;
    case 'FOLLOWUP_SEVERITY':
      return t.voiceAssistant.stepSpokenPrompts.severity;
    case 'FOLLOWUP_PROGRESSION':
      return t.voiceAssistant.stepSpokenPrompts.progression;
    case 'FOLLOWUP_DYNAMIC':
      return (
        draft.dynamicFollowUps?.[0]?.question_text || t.voiceAssistant.stepSpokenPrompts.additional
      );
    case 'FOLLOWUP_RED_FLAG':
      return activeFollowUpKey
        ? t.symptomAssessment.followUps[activeFollowUpKey]
        : t.voiceAssistant.stepSpokenPrompts.additional;
    case 'PATIENT_MODE':
      return conv.prompts.patientMode;
    case 'RETURNING_LOOKUP':
      return conv.prompts.returningLookup;
    case 'REG_NAME':
      return conv.prompts.askName;
    case 'REG_AGE':
      return conv.prompts.askAge;
    case 'REG_GENDER':
      return conv.prompts.askGender;
    case 'REG_VILLAGE':
      return conv.prompts.askVillage;
    case 'REG_MOBILE':
      return conv.prompts.askMobile;
    case 'CONSENT':
      return `${t.consent.points[0]} ${t.consent.points[1]} ${conv.prompts.askConsent}`;
    case 'VITALS_GUIDANCE':
      return conv.prompts.vitalsGuidance;
    case 'ASSESSMENT_AND_REPORT':
      return conv.prompts.generatingReport;
    case 'RESULT_AND_REPORT':
      return conv.prompts.reportReady;
    case 'SESSION_ENDING':
      return conv.prompts.sessionEnding;
    default:
      return conv.prompts.idle;
  }
}

export function buildSpokenReportExplanation(
  report: ScreeningReportOut,
  language: LanguageCode
): string {
  const t = TRANSLATIONS[language];
  const riskLabel = t.symptomAssessment.riskLabels[report.preliminary_result.preliminary_classification];
  const vitalClass =
    t.screeningReport.classifications[report.vital_measurements.overall_classification];
  const vitalsNote =
    report.vital_measurements.overall_classification === 'SIMULATED'
      ? t.voiceKiosk.spokenReportSimulatedNote
      : report.vital_measurements.overall_classification === 'UNAVAILABLE'
        ? t.voiceKiosk.spokenReportUnavailableNote
        : t.voiceKiosk.spokenReportRealNote;

  return `${t.voiceKiosk.spokenReportIntro.replace('{name}', report.patient_info.full_name)} ${riskLabel}. ${vitalsNote} (${vitalClass}). ${report.preliminary_result.recommended_next_step} ${t.screeningReport.medicalDisclaimer}`;
}
