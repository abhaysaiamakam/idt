import { ConversationStage, ConversationalIntakeDraft, RobotState } from './conversationTypes';
import { computeRemainingFollowUpKeys } from './conversationValidation';

export function determineNextSymptomFollowUpStage(
  draft: ConversationalIntakeDraft,
  hasActivePatient: boolean
): { stage: ConversationStage; nextFollowUpKey: ConversationalIntakeDraft['activeFollowUpKey'] } {
  if (!draft.durationCode) {
    return { stage: 'FOLLOWUP_DURATION', nextFollowUpKey: null };
  }
  if (!draft.severity) {
    return { stage: 'FOLLOWUP_SEVERITY', nextFollowUpKey: null };
  }
  if (!draft.progression) {
    return { stage: 'FOLLOWUP_PROGRESSION', nextFollowUpKey: null };
  }

  if ((draft.dynamicFollowUps?.length ?? 0) > 0) {
    return { stage: 'FOLLOWUP_DYNAMIC', nextFollowUpKey: null };
  }

  if (!draft.dynamicFlowUsed) {
    const remaining = computeRemainingFollowUpKeys(draft);
    if (remaining.length > 0) {
      return { stage: 'FOLLOWUP_RED_FLAG', nextFollowUpKey: remaining[0] };
    }
  }

  if (hasActivePatient) {
    return { stage: 'VITALS_GUIDANCE', nextFollowUpKey: null };
  }

  return { stage: 'PATIENT_MODE', nextFollowUpKey: null };
}

export function stageToDefaultRobotState(stage: ConversationStage): RobotState {
  switch (stage) {
    case 'IDLE':
      return 'IDLE';
    case 'GREETING':
      return 'GREETING';
    case 'LANGUAGE_CHOICE':
      return 'LANGUAGE_SELECTION';
    case 'SYMPTOM_DISCOVERY':
    case 'SYMPTOM_CONFIRM':
    case 'FOLLOWUP_DURATION':
    case 'FOLLOWUP_SEVERITY':
    case 'FOLLOWUP_PROGRESSION':
    case 'FOLLOWUP_DYNAMIC':
    case 'FOLLOWUP_RED_FLAG':
    case 'PATIENT_MODE':
    case 'RETURNING_LOOKUP':
    case 'REG_NAME':
    case 'REG_AGE':
    case 'REG_GENDER':
    case 'REG_VILLAGE':
    case 'REG_MOBILE':
    case 'CONSENT':
      return 'ASKING_QUESTION';
    case 'VITALS_GUIDANCE':
      return 'MEASUREMENT_GUIDANCE';
    case 'ASSESSMENT_AND_REPORT':
      return 'ASSESSMENT';
    case 'RESULT_AND_REPORT':
      return 'RESULT_EXPLANATION';
    case 'SESSION_ENDING':
      return 'SESSION_ENDING';
    default:
      return 'IDLE';
  }
}
