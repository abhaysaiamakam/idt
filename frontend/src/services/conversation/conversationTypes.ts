import { LanguageCode } from '../../types/kiosk';
import { GenderOption } from '../../types/patient';
import {
  DurationCode,
  DynamicFollowUpQuestion,
  FollowUpAnswer,
  FollowUpQuestionKey,
  ProgressionCode,
  SeverityCode,
  SymptomCategoryCode,
} from '../../types/symptoms';

export type RobotState =
  | 'IDLE'
  | 'VISITOR_DETECTED'
  | 'GREETING'
  | 'LANGUAGE_SELECTION'
  | 'LISTENING'
  | 'PROCESSING'
  | 'SPEAKING'
  | 'ASKING_QUESTION'
  | 'MEASUREMENT_GUIDANCE'
  | 'ASSESSMENT'
  | 'RESULT_EXPLANATION'
  | 'ERROR'
  | 'SESSION_ENDING';

export type ConversationStage =
  | 'IDLE'
  | 'GREETING'
  | 'LANGUAGE_CHOICE'
  | 'SYMPTOM_DISCOVERY'
  | 'SYMPTOM_CONFIRM'
  | 'FOLLOWUP_DURATION'
  | 'FOLLOWUP_SEVERITY'
  | 'FOLLOWUP_PROGRESSION'
  | 'FOLLOWUP_DYNAMIC'
  | 'FOLLOWUP_RED_FLAG'
  | 'PATIENT_MODE'
  | 'RETURNING_LOOKUP'
  | 'REG_NAME'
  | 'REG_AGE'
  | 'REG_GENDER'
  | 'REG_VILLAGE'
  | 'REG_MOBILE'
  | 'CONSENT'
  | 'VITALS_GUIDANCE'
  | 'ASSESSMENT_AND_REPORT'
  | 'RESULT_AND_REPORT'
  | 'SESSION_ENDING';

export interface ConversationMessage {
  id: string;
  sender: 'robot' | 'patient';
  text: string;
  language: LanguageCode;
  timestamp: string;
}

export interface PendingConfirmationDraft {
  stage: ConversationStage;
  rawTranscript: string;
  summaryText: string;
  extractedCategories?: SymptomCategoryCode[];
  extractedDuration?: DurationCode | null;
  extractedSeverity?: SeverityCode | null;
  extractedProgression?: ProgressionCode | null;
  extractedText?: string;
  extractedAge?: number | null;
  extractedGender?: GenderOption | null;
  extractedMobile?: string | null;
  extractedYesNo?: FollowUpAnswer | null;
  ambiguous: boolean;
}

export interface ConversationalIntakeDraft {
  selectedCategories: SymptomCategoryCode[];
  freeTextDescription: string;
  durationCode: DurationCode | null;
  severity: SeverityCode | null;
  progression: ProgressionCode | null;
  additionalAnswers: Partial<Record<FollowUpQuestionKey, FollowUpAnswer>>;
  activeFollowUpKey: FollowUpQuestionKey | null;
  dynamicFollowUps?: DynamicFollowUpQuestion[];
  dynamicFlowUsed?: boolean;

  fullName: string;
  ageYears: number | null;
  gender: GenderOption | null;
  villageLocation: string;
  mobileNumber: string;
  consentAccepted: boolean;
  voiceConfirmedUsed: boolean;
}

export function createInitialIntakeDraft(): ConversationalIntakeDraft {
  return {
    selectedCategories: [],
    freeTextDescription: '',
    durationCode: null,
    severity: null,
    progression: null,
    additionalAnswers: {},
    activeFollowUpKey: null,
    dynamicFollowUps: [],
    dynamicFlowUsed: false,
    fullName: '',
    ageYears: null,
    gender: null,
    villageLocation: '',
    mobileNumber: '',
    consentAccepted: false,
    voiceConfirmedUsed: false,
  };
}
