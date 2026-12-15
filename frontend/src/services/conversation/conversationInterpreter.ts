import { LanguageCode } from '../../types/kiosk';
import { FollowUpQuestionKey } from '../../types/symptoms';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  extractAgeFromSpeech,
  extractAllSymptomsFromText,
  extractGenderFromSpeech,
  extractLanguageChoice,
  extractOptionalDurationFromText,
  extractOptionalProgressionFromText,
  extractOptionalSeverityFromText,
  extractYesNoAnswer,
  normalizeIndicDigits,
} from '../voice/voiceService';
import { ConversationStage, PendingConfirmationDraft } from './conversationTypes';

const SKIP_KEYWORDS = [
  'skip',
  'no mobile',
  'dont have',
  "don't have",
  'none',
  'ಇಲ್ಲ',
  'ಬೇಡ',
  'ಮುಂದೆ',
  'नहीं',
  'छोड़ें',
  'आगे',
];

function isSkipPhrase(raw: string): boolean {
  const n = raw.trim().toLowerCase();
  return SKIP_KEYWORDS.some((kw) => n.includes(kw));
}

function extractMobileDigits(raw: string): string | null {
  const digits = normalizeIndicDigits(raw).replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return digits;
  }
  return null;
}

export function interpretConversationInput(
  stage: ConversationStage,
  rawTranscript: string,
  language: LanguageCode,
  activeFollowUpKey?: FollowUpQuestionKey | null
): PendingConfirmationDraft {
  const clean = rawTranscript.trim();
  const dict = TRANSLATIONS[language];

  if (!clean) {
    return {
      stage,
      rawTranscript: clean,
      summaryText: '',
      ambiguous: true,
    };
  }

  if (stage === 'LANGUAGE_CHOICE') {
    const langChoice = extractLanguageChoice(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: langChoice ? langChoice.toUpperCase() : clean,
      extractedText: langChoice ?? undefined,
      ambiguous: !langChoice,
    };
  }

  if (stage === 'SYMPTOM_DISCOVERY') {
    const categories = extractAllSymptomsFromText(clean);
    const duration = extractOptionalDurationFromText(clean);
    const severity = extractOptionalSeverityFromText(clean);
    const progression = extractOptionalProgressionFromText(clean);

    const catNames =
      categories.length > 0
        ? categories.map((c) => dict.symptomAssessment.categories[c]).join(', ')
        : clean;
    const extras: string[] = [];
    if (duration) extras.push(dict.symptomAssessment.durations[duration]);
    if (severity) extras.push(dict.symptomAssessment.severities[severity]);
    if (progression) extras.push(dict.symptomAssessment.progressions[progression]);

    const summary = extras.length > 0 ? `${catNames} (${extras.join(', ')})` : catNames;
    return {
      stage,
      rawTranscript: clean,
      summaryText: summary,
      extractedCategories: categories.length > 0 ? categories : ['other'],
      extractedDuration: duration,
      extractedSeverity: severity,
      extractedProgression: progression,
      extractedText: clean,
      ambiguous: false,
    };
  }

  if (stage === 'FOLLOWUP_DURATION') {
    const duration = extractOptionalDurationFromText(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: duration ? dict.symptomAssessment.durations[duration] : clean,
      extractedDuration: duration,
      ambiguous: !duration,
    };
  }

  if (stage === 'FOLLOWUP_SEVERITY') {
    const severity = extractOptionalSeverityFromText(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: severity ? dict.symptomAssessment.severities[severity] : clean,
      extractedSeverity: severity,
      ambiguous: !severity,
    };
  }

  if (stage === 'FOLLOWUP_PROGRESSION') {
    const progression = extractOptionalProgressionFromText(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: progression ? dict.symptomAssessment.progressions[progression] : clean,
      extractedProgression: progression,
      ambiguous: !progression,
    };
  }

  if (stage === 'FOLLOWUP_DYNAMIC') {
    const yesNo = extractYesNoAnswer(clean);
    const label = yesNo ? dict.symptomAssessment.followUpAnswers[yesNo] : clean;
    return {
      stage,
      rawTranscript: clean,
      summaryText: label,
      extractedYesNo: yesNo,
      extractedText: label,
      ambiguous: false,
    };
  }

  if (stage === 'FOLLOWUP_RED_FLAG' && activeFollowUpKey) {
    const ans = extractYesNoAnswer(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: ans ? dict.symptomAssessment.followUpAnswers[ans] : clean,
      extractedYesNo: ans,
      ambiguous: !ans,
    };
  }

  if (stage === 'REG_NAME' || stage === 'REG_VILLAGE') {
    const sanitized = clean.replace(/^(my name is|i am|ನನ್ನ ಹೆಸರು|मेरा नाम)\s+/i, '').trim();
    const valid = sanitized.length >= 2 && sanitized.length <= 100;
    return {
      stage,
      rawTranscript: clean,
      summaryText: sanitized,
      extractedText: valid ? sanitized : undefined,
      ambiguous: !valid,
    };
  }

  if (stage === 'REG_AGE') {
    const age = extractAgeFromSpeech(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: age !== null ? String(age) : clean,
      extractedAge: age,
      ambiguous: age === null,
    };
  }

  if (stage === 'REG_GENDER') {
    const gender = extractGenderFromSpeech(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: gender ? dict.registrationForm.genderOptions[gender] : clean,
      extractedGender: gender,
      ambiguous: !gender,
    };
  }

  if (stage === 'REG_MOBILE') {
    if (isSkipPhrase(clean)) {
      return {
        stage,
        rawTranscript: clean,
        summaryText: dict.common.optionalMarker,
        extractedMobile: '',
        ambiguous: false,
      };
    }
    const digits = extractMobileDigits(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: digits ?? clean,
      extractedMobile: digits,
      ambiguous: !digits,
    };
  }

  if (stage === 'CONSENT' || stage === 'SYMPTOM_CONFIRM') {
    const ans = extractYesNoAnswer(clean);
    return {
      stage,
      rawTranscript: clean,
      summaryText: ans ? dict.symptomAssessment.followUpAnswers[ans] : clean,
      extractedYesNo: ans,
      ambiguous: !ans || ans === 'not_sure',
    };
  }

  return {
    stage,
    rawTranscript: clean,
    summaryText: clean,
    extractedText: clean,
    ambiguous: false,
  };
}
