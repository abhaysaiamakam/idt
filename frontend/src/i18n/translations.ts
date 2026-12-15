import { LanguageCode, LanguageOption, ScreenId } from '../types/kiosk';
import { GenderOption } from '../types/patient';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'kn',
    nativeName: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    regionLabel: 'ಕರ್ನಾಟಕ / Karnataka',
    sampleGreeting: 'ನಮಸ್ಕಾರ, ಆರೋಗ್ಯಪಾಡ್‌ಗೆ ಸ್ವಾಗತ',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    regionLabel: 'Global / Standard',
    sampleGreeting: 'Hello, welcome to AarogyaPod',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    regionLabel: 'भारत / India',
    sampleGreeting: 'नमस्ते, आरोग्यपॉड में आपका स्वागत है',
  },
];

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    stationLabel: string;
  };
  common: {
    skipToContent: string;
    backHome: string;
    changeLanguage: string;
    emergencyHelp: string;
    onlineLabel: string;
    offlineLabel: string;
    offlineSimulatorToggle: string;
    autoNetworkLabel: string;
    forcedOfflineLabel: string;
    safetyDisclaimerTitle: string;
    safetyDisclaimerBody: string;
    milestoneBadgePrefix: string;
    foundationStatus: string;
    goToScreen: string;
    previousScreen: string;
    nextScreen: string;
    close: string;
    requiredMarker: string;
    optionalMarker: string;
    errorPrefix: string;
    footerStatus: string;
  };
  nav: Record<ScreenId, string>;
  welcome: {
    badge: string;
    headline: string;
    subheadline: string;
    startScreeningCta: string;
    selectLanguageCta: string;
    quickStepsTitle: string;
    steps: { title: string; description: string }[];
    offlineReadyNote: string;
  };
  languageScreen: {
    title: string;
    subtitle: string;
    activeLabel: string;
    selectInstruction: string;
    continueToWelcome: string;
    continueToRegistration: string;
  };
  emergencyDialog: {
    title: string;
    description: string;
    callNotice: string;
    deviceInfo: string;
    confirmTrigger: string;
    cancel: string;
    recordedNote: string;
  };
  patientEntry: {
    title: string;
    subtitle: string;
    newPatientTitle: string;
    newPatientDesc: string;
    returningPatientTitle: string;
    returningPatientDesc: string;
    storageNoticeTitle: string;
    storageNoticeBody: string;
    activeSessionBanner: string;
    openDashboardCta: string;
  };
  registrationForm: {
    heading: string;
    subheading: string;
    fullNameLabel: string;
    fullNameHint: string;
    ageModeLegend: string;
    ageModeYearsOption: string;
    ageModeDobOption: string;
    ageYearsLabel: string;
    ageYearsHint: string;
    dobLabel: string;
    dobHint: string;
    genderLegend: string;
    genderOptions: Record<GenderOption, string>;
    mobileLabel: string;
    mobileHint: string;
    villageLabel: string;
    villageHint: string;
    preferredLanguageLabel: string;
    preferredLanguageHint: string;
    reviewConsentCta: string;
    cancelCta: string;
    validationSummaryTitle: string;
    errors: {
      fullNameRequired: string;
      fullNameLength: string;
      ageRequired: string;
      ageRange: string;
      dobRequired: string;
      dobInvalid: string;
      genderRequired: string;
      mobileInvalid: string;
      villageRequired: string;
      villageLength: string;
    };
  };
  consent: {
    heading: string;
    subheading: string;
    patientReviewTitle: string;
    explanationTitle: string;
    points: string[];
    checkboxLabel: string;
    checkboxRequiredError: string;
    versionLabel: string;
    confirmAndSaveCta: string;
    savingLabel: string;
    backToEditCta: string;
    cancelRegistrationCta: string;
    storageSaveError: string;
    backendUnavailableError: string;
    validationSaveError: string;
    duplicateCodeError: string;
  };
  returningPatient: {
    heading: string;
    subheading: string;
    queryLabel: string;
    queryHint: string;
    searchCta: string;
    searchingLabel: string;
    clearSearchCta: string;
    invalidQueryError: string;
    noMatchTitle: string;
    noMatchBody: string;
    switchToNewCta: string;
    multipleMatchTitle: string;
    multipleMatchBody: string;
    singleMatchTitle: string;
    selectPatientCta: string;
    confirmProceedCta: string;
    storageErrorTitle: string;
    backendUnavailableError: string;
    retrySearchCta: string;
    registeredOnLabel: string;
    patientIdLabel: string;
    villageLabel: string;
    mobileLabel: string;
    notProvided: string;
  };
  patientDashboard: {
    noPatientTitle: string;
    noPatientBody: string;
    goToRegistrationCta: string;
    welcomePrefix: string;
    patientCardTitle: string;
    patientIdLabel: string;
    patientCodeLabel: string;
    preferredLanguageLabel: string;
    registrationDateLabel: string;
    villageLabel: string;
    ageGenderLabel: string;
    consentStatusLabel: string;
    consentVerifiedValue: string;
    storageBadgeTitle: string;
    storageBadgeBody: string;
    workflowTitle: string;
    workflowNoScreeningNote: string;
    statusCompleted: string;
    statusNotStarted: string;
    steps: {
      id: 'registration' | 'symptoms' | 'vitals' | 'assessment' | 'report';
      title: string;
      detail: string;
    }[];
    nextStepsTitle: string;
    startSymptomsCta: string;
    startVitalsCta: string;
    viewReportBlueprintCta: string;
    switchPatientCta: string;
    yearsSuffix: string;
  };
  adminDashboard: {
    title: string;
    subtitle: string;
    noPatientLoginBanner: string;
    refreshStatusCta: string;
    refreshingLabel: string;
    backendCardTitle: string;
    localDbCardTitle: string;
    cloudCardTitle: string;
    syncQueueCardTitle: string;
    statusConnected: string;
    statusUnavailable: string;
    statusNotConfigured: string;
    pendingSyncLabel: string;
    failedSyncLabel: string;
    syncedCountLabel: string;
    lastSyncLabel: string;
    neverSyncedLabel: string;
    staffAuthTitle: string;
    staffAuthSubtitle: string;
    emailLabel: string;
    passwordLabel: string;
    showPasswordLabel: string;
    hidePasswordLabel: string;
    signInCta: string;
    signingInLabel: string;
    signOutCta: string;
    signedInAsLabel: string;
    facilityLabel: string;
    globalScopeLabel: string;
    roles: {
      admin: string;
      healthcare_worker: string;
      doctor: string;
    };
    syncNowCta: string;
    syncingNowLabel: string;
    doctorSyncNotice: string;
    totalPatientsLabel: string;
    auditLogsTitle: string;
    auditActionCol: string;
    auditRoleCol: string;
    auditResourceCol: string;
    auditTimeCol: string;
    noAuditLogsLabel: string;
    sessionExpiredError: string;
    invalidCredentialsError: string;
    cloudAuthUnavailableError: string;
    validationCredentialsError: string;
  };
  vitalMonitoring: {
    title: string;
    subtitle: string;
    noPatientTitle: string;
    noPatientBody: string;
    goToRegistrationCta: string;
    activePatientLabel: string;
    simulationBannerTitle: string;
    simulationBannerBody: string;
    deviceStatusTitle: string;
    providerLabel: string;
    providerSimulated: string;
    providerEsp32: string;
    deviceIdLabel: string;
    connectionLabel: string;
    connectionStates: {
      connected: string;
      disconnected: string;
      paused: string;
    };
    sensorsHeading: string;
    sensorNames: {
      max30102: string;
      ds18b20: string;
      blood_pressure: string;
      emergency_button: string;
    };
    sensorStates: {
      available: string;
      unavailable: string;
      poor_signal: string;
      not_integrated: string;
    };
    controlsTitle: string;
    scenarioLabel: string;
    scenarios: {
      normal: string;
      poor_signal: string;
      sensor_unavailable: string;
      disconnected: string;
    };
    startMonitoringCta: string;
    stopMonitoringCta: string;
    startingLabel: string;
    stoppingLabel: string;
    streamStatusLabel: string;
    streamLive: string;
    streamFallback: string;
    streamIdle: string;
    signalQualityLabel: string;
    signalStates: {
      good: string;
      fair: string;
      poor: string;
      unavailable: string;
    };
    lastMeasuredLabel: string;
    noMeasurementYet: string;
    cards: {
      heartRateTitle: string;
      heartRateHint: string;
      spo2Title: string;
      spo2Hint: string;
      temperatureTitle: string;
      temperatureHint: string;
      bpTitle: string;
      bpUnavailableText: string;
      bpHint: string;
    };
    metricStatuses: {
      valid: string;
      unavailable: string;
      poor_signal: string;
      error: string;
      not_available: string;
    };
    simulatedBadge: string;
    historyTitle: string;
    historyEmpty: string;
    historyCols: {
      time: string;
      heartRate: string;
      spo2: string;
      temperature: string;
      bloodPressure: string;
      quality: string;
      source: string;
    };
    emergencySectionTitle: string;
    emergencySectionDesc: string;
    emergencyTriggerCta: string;
    emergencyTriggeringLabel: string;
    emergencyRecordedTitle: string;
    emergencyNoticeNoExternalDispatch: string;
    emergencyTimestampLabel: string;
    emergencyAcknowledgeLocalCta: string;
    emergencyLocalAckDone: string;
    backendUnavailableError: string;
    loadHistoryError: string;
  };
  symptomAssessment: {
    noPatientTitle: string;
    noPatientBody: string;
    goToRegistrationCta: string;
    activePatientLabel: string;
    progressLabel: string;
    stepOfLabel: string;
    backCta: string;
    continueCta: string;
    editCta: string;
    submitCta: string;
    submittingLabel: string;
    startNewCta: string;
    goToVitalsCta: string;
    offlineBannerTitle: string;
    offlineBannerBody: string;
    preliminaryDisclaimer: string;
    demonstrationNotice: string;
    voiceReadyNote: string;
    steps: {
      introTitle: string;
      introBody: string;
      introStartCta: string;
      symptomsTitle: string;
      symptomsHint: string;
      symptomsCoverageNote: string;
      freeTextLabel: string;
      freeTextHint: string;
      durationTitle: string;
      durationHint: string;
      severityTitle: string;
      severityHint: string;
      severitySafetyNote: string;
      progressionTitle: string;
      progressionHint: string;
      additionalTitle: string;
      additionalHint: string;
      additionalNonAssumptionNote: string;
      reviewTitle: string;
      reviewHint: string;
      resultTitle: string;
      resultSubtitle: string;
    };
    categories: {
      fever: string;
      cough: string;
      difficulty_breathing: string;
      headache: string;
      chest_discomfort: string;
      stomach_pain: string;
      vomiting: string;
      dizziness: string;
      weakness: string;
      body_pain: string;
      other: string;
    };
    durations: {
      today: string;
      '1_2_days': string;
      '3_7_days': string;
      more_than_week: string;
      more_than_month: string;
      not_sure: string;
    };
    severities: {
      mild: string;
      moderate: string;
      severe: string;
      very_severe: string;
      not_sure: string;
    };
    progressions: {
      getting_better: string;
      staying_same: string;
      getting_worse: string;
      comes_and_goes: string;
      not_sure: string;
    };
    followUps: {
      has_difficulty_breathing: string;
      has_chest_discomfort: string;
      lost_consciousness: string;
      repeated_vomiting: string;
      severe_weakness: string;
    };
    followUpAnswers: {
      yes: string;
      no: string;
      not_sure: string;
    };
    validation: {
      selectSymptomRequired: string;
      selectDurationRequired: string;
      selectSeverityRequired: string;
      selectProgressionRequired: string;
      backendUnavailable: string;
    };
    riskLabels: {
      emergency_attention: string;
      urgent_medical_review: string;
      routine_medical_review: string;
      insufficient_information: string;
    };
    emergencyWarningTitle: string;
    emergencyWarningBody: string;
    aiStatusTitle: string;
    aiStatuses: {
      not_requested: string;
      offline_skipped: string;
      api_key_missing: string;
      completed: string;
      timeout: string;
      unavailable: string;
      rate_limited: string;
      auth_failed: string;
      invalid_output: string;
    };
    aiSummaryHeading: string;
    aiMissingInfoHeading: string;
    resultSections: {
      reportedSymptoms: string;
      freeTextNote: string;
      duration: string;
      severity: string;
      progression: string;
      followUpSigns: string;
      vitalsContext: string;
      vitalsUnavailable: string;
      vitalsSimulatedWarning: string;
      vitalsTimestamp: string;
      vitalsSource: string;
      recommendedNextStep: string;
      triggeredRules: string;
      limitations: string;
      assessedAt: string;
      modeOffline: string;
      modeOnline: string;
      geminiUsedYes: string;
      geminiUsedNo: string;
      reviewStatusLabel: string;
    };
    reviewStatuses: {
      pending_review: string;
      reviewed: string;
      referred: string;
      follow_up_required: string;
    };
    staffReview: {
      sectionTitle: string;
      sectionSubtitle: string;
      emptyList: string;
      refreshCta: string;
      noteLabel: string;
      statusLabel: string;
      saveReviewCta: string;
      savingReviewLabel: string;
      savedNotice: string;
      ruleIdsLabel: string;
      reviewedByLabel: string;
    };
  };
  voiceAssistant: {
    panelTitle: string;
    panelSubtitle: string;
    localeBadgePrefix: string;
    languageSelectorLabel: string;
    languageReadyLabel: string;
    languageNoVoiceLabel: string;
    safetyRuleNotice: string;
    consentTitle: string;
    consentBody: string;
    consentAllowCta: string;
    consentDeclineCta: string;
    consentGrantedStatus: string;
    consentDeclinedStatus: string;
    listenInstructionCta: string;
    repeatInstructionCta: string;
    stopSpeakingCta: string;
    startListeningCta: string;
    stopListeningCta: string;
    cancelListeningCta: string;
    switchManualCta: string;
    listeningLabel: string;
    speakingLabel: string;
    idleLabel: string;
    micPermissionLabel: string;
    permissionStates: {
      granted: string;
      denied: string;
      prompt: string;
      unknown: string;
    };
    recognizedHeading: string;
    editTextLabel: string;
    suggestedMappingLabel: string;
    readBackPrefix: string;
    readBackSuffix: string;
    ambiguousWarning: string;
    confirmCta: string;
    tryAgainCta: string;
    editTextCta: string;
    confirmedNotice: string;
    followUpTargetLabel: string;
    errors: {
      UNSUPPORTED_BROWSER: string;
      PERMISSION_DENIED: string;
      NO_MICROPHONE: string;
      LANGUAGE_UNSUPPORTED: string;
      NETWORK_ERROR: string;
      OFFLINE_STT_UNAVAILABLE: string;
      TIMEOUT: string;
      EMPTY_RESULT: string;
      USER_CANCELLED: string;
      TTS_UNAVAILABLE: string;
      TTS_VOICE_UNAVAILABLE: string;
      AUTOPLAY_BLOCKED: string;
      RECOGNITION_FAILED: string;
    };
    stepSpokenPrompts: {
      intro: string;
      symptoms: string;
      duration: string;
      severity: string;
      progression: string;
      additional: string;
    };
  };
  screeningReport: {
    screenTitle: string;
    screenSubtitle: string;
    noPatientTitle: string;
    noPatientBody: string;
    goToRegistrationCta: string;
    incompleteSessionTitle: string;
    incompleteSessionBody: string;
    goToSymptomsCta: string;
    generateReportCta: string;
    generatingLabel: string;
    refreshReportCta: string;
    printReportCta: string;
    downloadJsonCta: string;
    downloadHtmlCta: string;
    backToDashboardCta: string;
    backendError: string;
    reportCodeLabel: string;
    generatedAtLabel: string;
    syncStatusLabel: string;
    syncStatuses: {
      pending: string;
      synced: string;
    };
    reportStatuses: {
      completed: string;
      completed_partial_vitals: string;
    };
    partialVitalsNotice: string;
    disclaimerTitle: string;
    medicalDisclaimer: string;
    sections: {
      patientTitle: string;
      patientName: string;
      patientCode: string;
      age: string;
      gender: string;
      village: string;
      preferredLanguage: string;
      screeningDate: string;
      screeningTime: string;
      vitalsTitle: string;
      metricCol: string;
      valueCol: string;
      classificationCol: string;
      sourceCol: string;
      timestampCol: string;
      bpLabel: string;
      symptomsTitle: string;
      selectedSymptoms: string;
      freeText: string;
      voiceConfirmedLabel: string;
      voiceYes: string;
      voiceNo: string;
      assessmentTime: string;
      preliminaryTitle: string;
      classificationLabel: string;
      validationStatusLabel: string;
      recommendedNextStep: string;
      ruleIdsLabel: string;
      limitationsLabel: string;
      reviewTitle: string;
      unreviewedNotice: string;
      reviewedByLabel: string;
      reviewedAtLabel: string;
      commentsLabel: string;
      followUpLabel: string;
    };
    classifications: {
      REAL: string;
      SIMULATED: string;
      UNAVAILABLE: string;
      INVALID: string;
    };
  };
  healthRecord: {
    title: string;
    subtitle: string;
    selectPatientPrompt: string;
    searchPlaceholder: string;
    loadRecordCta: string;
    loadingLabel: string;
    emptyReports: string;
    emptyVitals: string;
    emptyAssessments: string;
    reportsHeading: string;
    vitalsHeading: string;
    assessmentsHeading: string;
    openReportCta: string;
    reviewFormTitle: string;
    reviewStatusLabel: string;
    reviewNoteLabel: string;
    followUpLabel: string;
    saveReviewCta: string;
    savingReviewLabel: string;
    reviewSavedNotice: string;
    loadError: string;
    patientCodeFilterLabel: string;
  };
  voiceKiosk: {
    robotName: string;
    staffAccessCta: string;
    manualFallbackViewCta: string;
    returnToAssistantCta: string;
    startVoiceSessionCta: string;
    tapToSpeakCta: string;
    stopListeningCta: string;
    repeatPromptCta: string;
    confirmAnswerCta: string;
    tryAgainCta: string;
    editTextCta: string;
    typeInsteadCta: string;
    skipOptionalCta: string;
    yesCta: string;
    noCta: string;
    notSureCta: string;
    newVisitCta: string;
    returningVisitCta: string;
    continueToAssessmentCta: string;
    finishSessionCta: string;
    stillTherePrompt: string;
    stayHereCta: string;
    endSessionNowCta: string;
    textSizeLargeCta: string;
    highContrastCta: string;
    muteAudioCta: string;
    unmuteAudioCta: string;
    enableAudioRecoveryCta: string;
    audioAutoplayNotice: string;
    cameraPresenceLabel: string;
    cameraStates: {
      active: string;
      visitorPresent: string;
      paused: string;
      unavailable: string;
      denied: string;
    };
    privacyCameraBadge: string;
    micReadyLabel: string;
    micListeningLabel: string;
    speakingLabel: string;
    voiceOutputUnavailableHint: string;
    robotStates: Record<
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
      | 'SESSION_ENDING',
      string
    >;
    stageProgressLabels: {
      welcome: string;
      language: string;
      symptoms: string;
      detailsConsent: string;
      vitals: string;
      report: string;
    };
    prompts: {
      idle: string;
      greeting: string;
      chooseLanguage: string;
      askSymptoms: string;
      confirmSymptomsTemplate: string;
      patientMode: string;
      returningLookup: string;
      askName: string;
      askAge: string;
      askGender: string;
      askVillage: string;
      askMobile: string;
      askConsent: string;
      vitalsGuidance: string;
      generatingReport: string;
      reportReady: string;
      sessionEnding: string;
      confirmHeardPrefix: string;
      unclearRetry: string;
    };
    spokenReportIntro: string;
    spokenReportSimulatedNote: string;
    spokenReportRealNote: string;
    spokenReportUnavailableNote: string;
    conversationLogTitle: string;
    typePlaceholder: string;
    sendTypedCta: string;
    consentConfirmCta: string;
  };
  staffSetup: {
    title: string;
    subtitle: string;
    audioSectionTitle: string;
    activateAudioCta: string;
    audioActiveBadge: string;
    audioNotActivatedBadge: string;
    cameraSectionTitle: string;
    enableCameraCta: string;
    disableCameraCta: string;
    cameraPrivacyDisclosure: string;
    micTestCta: string;
    micWorkingBadge: string;
    speakerTestCta: string;
    voiceAvailabilityTitle: string;
    voiceAvailableLabel: string;
    voiceMissingLabel: string;
    resetSessionCta: string;
    sessionResetNotice: string;
    openClassicFallbackCta: string;
  };
  careGuidance: {
    sectionTitle: string;
    noGuidanceNotice: string;
    doctorApprovedBadge: string;
    clinicianLabel: string;
    recommendationLabel: string;
    medicineLabel: string;
    dosageLabel: string;
    durationLabel: string;
    safetyVerifiedNote: string;
    readOnlyPatientNotice: string;
    doctorFormTitle: string;
    allergyCheckedLabel: string;
    contraindicationCheckedLabel: string;
    saveGuidanceCta: string;
    guidanceSavedNotice: string;
    doctorOnlyNotice: string;
  };
  blueprints: Record<
    Exclude<
      ScreenId,
      | 'welcome'
      | 'language'
      | 'registration'
      | 'dashboard'
      | 'symptoms'
      | 'vitals'
      | 'assessment'
      | 'report'
      | 'admin'
    >,
    {
      title: string;
      subtitle: string;
      milestoneTag: string;
      plannedCapabilities: string[];
      offlineSupportNote: string;
    }
  >;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brand: {
      name: 'AarogyaPod',
      tagline: 'Smart Automated Rural Healthcare Station',
      stationLabel: 'Station AAROGYAPOD_001',
    },
    common: {
      skipToContent: 'Skip to main content',
      backHome: 'Welcome Home',
      changeLanguage: 'Language',
      emergencyHelp: 'Emergency Help',
      onlineLabel: 'Online',
      offlineLabel: 'Offline Mode',
      offlineSimulatorToggle: 'Test Offline Mode',
      autoNetworkLabel: 'Network: Auto',
      forcedOfflineLabel: 'Network: Simulated Offline',
      safetyDisclaimerTitle: 'Clinical Safety Notice',
      safetyDisclaimerBody:
        'AarogyaPod provides preliminary health screening only. It is not an AI doctor and does not diagnose diseases or prescribe medicines. Always consult a qualified healthcare professional.',
      milestoneBadgePrefix: 'Milestone',
      foundationStatus: 'UI Blueprint Ready — Backend & Service Logic Scheduled',
      goToScreen: 'Open Screen',
      previousScreen: 'Previous',
      nextScreen: 'Next',
      close: 'Close',
      requiredMarker: 'Required',
      optionalMarker: 'Optional',
      errorPrefix: 'Error:',
      footerStatus: 'Milestone 8: Screening Report & Patient Health Record',
    },
    nav: {
      welcome: 'Welcome',
      language: 'Language',
      registration: 'Registration',
      dashboard: 'Patient Home',
      symptoms: 'Symptoms',
      vitals: 'Vitals',
      assessment: 'Assessment',
      report: 'Health Report',
      consultation: 'Doctor Consult',
      admin: 'Admin Status',
    },
    welcome: {
      badge: 'Touch-Friendly Health Kiosk',
      headline: 'Simple, Guided Health Screening Near You',
      subheadline:
        'Check your basic vitals, describe how you feel in Kannada, English, or Hindi, and receive a clear preliminary health summary—even without internet.',
      startScreeningCta: 'Start Health Screening',
      selectLanguageCta: 'Choose Language (ಕನ್ನಡ / English / हिन्दी)',
      quickStepsTitle: 'How Your Checkup Works',
      steps: [
        {
          title: '1. Choose Language & Register',
          description: 'Pick Kannada, English, or Hindi and enter basic details with consent.',
        },
        {
          title: '2. Share Symptoms & Check Vitals',
          description: 'Speak or type how you feel, then measure heart rate, SpO2, temperature, and BP.',
        },
        {
          title: '3. View Summary & Consult',
          description: 'Get a clear health report or request a remote doctor when internet is available.',
        },
      ],
      offlineReadyNote: 'Core screening works offline and syncs automatically when connectivity returns.',
    },
    languageScreen: {
      title: 'Select Your Preferred Language',
      subtitle: 'All buttons, instructions, and health screening labels update immediately.',
      activeLabel: 'Selected',
      selectInstruction: 'Tap a large card below to switch language:',
      continueToWelcome: 'Back to Welcome',
      continueToRegistration: 'Proceed to Patient Registration',
    },
    emergencyDialog: {
      title: 'Emergency Assistance Alert',
      description:
        'Use this only if the patient has severe chest pain, breathing trouble, fainting, or needs urgent medical attention.',
      callNotice:
        'In Milestone 5, pressing Confirm will also pair with the physical ESP32 emergency push button and dispatch an alert to the backend.',
      deviceInfo: 'Kiosk ID: AAROGYAPOD_001',
      confirmTrigger: 'Acknowledge Emergency Notice',
      cancel: 'Cancel — Return Safely',
      recordedNote: 'Emergency alert preview acknowledged locally in Milestone 1.',
    },
    patientEntry: {
      title: 'Patient Registration & Lookup',
      subtitle: 'Choose whether you are registering for the first time or returning to this station.',
      newPatientTitle: 'New Patient',
      newPatientDesc: 'Register basic details, confirm consent, and receive your Patient ID.',
      returningPatientTitle: 'Returning Patient',
      returningPatientDesc: 'Find your existing record using your Patient ID or mobile number.',
      storageNoticeTitle: 'Local Station Persistence (FastAPI + SQLite)',
      storageNoticeBody:
        'Patient records and consent are validated by the local FastAPI backend and stored in SQLite on this station. Cloud Supabase sync arrives in Milestones 4 & 8.',
      activeSessionBanner: 'Active patient session loaded:',
      openDashboardCta: 'Open Patient Dashboard',
    },
    registrationForm: {
      heading: 'New Patient Details',
      subheading: 'Only essential screening details are collected. Fields marked Required must be filled.',
      fullNameLabel: 'Full Name',
      fullNameHint: 'Enter the patient’s full name (at least 2 characters).',
      ageModeLegend: 'Age or Date of Birth',
      ageModeYearsOption: 'Enter Age (Years)',
      ageModeDobOption: 'Enter Date of Birth',
      ageYearsLabel: 'Age in Years',
      ageYearsHint: 'Enter a whole number between 0 and 125.',
      dobLabel: 'Date of Birth',
      dobHint: 'Select a valid birth date not in the future.',
      genderLegend: 'Gender',
      genderOptions: {
        female: 'Female',
        male: 'Male',
        other: 'Other',
        prefer_not_to_say: 'Prefer not to say',
      },
      mobileLabel: 'Mobile Number',
      mobileHint: 'Optional. Enter 10 digits (e.g. 9876543210) to help look up records later.',
      villageLabel: 'Village / Town / Locality',
      villageHint: 'Enter your village, ward, or nearest town name.',
      preferredLanguageLabel: 'Preferred Language',
      preferredLanguageHint: 'Reports and kiosk instructions will use this language.',
      reviewConsentCta: 'Review Consent & Continue',
      cancelCta: 'Cancel',
      validationSummaryTitle: 'Please check the highlighted fields below:',
      errors: {
        fullNameRequired: 'Please enter the patient’s full name.',
        fullNameLength: 'Full name must be between 2 and 100 characters.',
        ageRequired: 'Please enter the patient’s age in years.',
        ageRange: 'Age must be a whole number from 0 to 125.',
        dobRequired: 'Please select the patient’s date of birth.',
        dobInvalid: 'Please enter a valid date of birth that is not in the future.',
        genderRequired: 'Please select a gender option.',
        mobileInvalid: 'Enter a valid 10-digit mobile number or leave this field blank.',
        villageRequired: 'Please enter your village or locality name.',
        villageLength: 'Village or locality must be between 2 and 120 characters.',
      },
    },
    consent: {
      heading: 'Patient Consent & Privacy Review',
      subheading: 'Please read carefully before saving your registration.',
      patientReviewTitle: 'Registration Summary to Save',
      explanationTitle: 'How Your Information Is Used',
      points: [
        'AarogyaPod collects basic patient details (name, age/date of birth, gender, village, optional mobile) and screening measurements.',
        'Your information is used strictly to prepare a preliminary health screening summary and maintain your station visit record.',
        'AarogyaPod does not replace a qualified doctor. It never independently diagnoses diseases or prescribes medicines.',
        'When internet and online AI/cloud features are enabled, relevant screening information may be processed by online AI services and cloud storage, subject to your consent and security safeguards.',
      ],
      checkboxLabel:
        'I have read and understood this explanation, and I give my consent to collect and process my basic details for preliminary health screening.',
      checkboxRequiredError:
        'You must check the consent box above before registration can be saved.',
      versionLabel: 'Consent Version',
      confirmAndSaveCta: 'Confirm Consent & Complete Registration',
      savingLabel: 'Saving Registration...',
      backToEditCta: 'Back to Edit Details',
      cancelRegistrationCta: 'Cancel Registration',
      storageSaveError:
        'Could not save your registration to the local backend database. Please try again.',
      backendUnavailableError:
        'The local AarogyaPod backend server is not reachable. Please ensure FastAPI is running on this station and retry.',
      validationSaveError:
        'Some registration details failed server validation. Please go back and review your entries.',
      duplicateCodeError:
        'A patient record with this code already exists. Please try submitting again.',
    },
    returningPatient: {
      heading: 'Find Returning Patient',
      subheading: 'Search using your Patient ID (e.g. AP-XXXX-XXXX or UUID) or 10-digit mobile number.',
      queryLabel: 'Patient ID or Mobile Number',
      queryHint: 'Enter your AP-... code, full Patient UUID, or registered 10-digit mobile number.',
      searchCta: 'Search Patient',
      searchingLabel: 'Searching...',
      clearSearchCta: 'Clear',
      invalidQueryError: 'Enter a valid Patient ID (at least 4 characters) or 10-digit mobile number.',
      noMatchTitle: 'No Matching Patient Found',
      noMatchBody:
        'No registered patient matched that ID or mobile number on this device. Check the spelling or register as a new patient.',
      switchToNewCta: 'Register as New Patient',
      multipleMatchTitle: 'Multiple Patients Matched',
      multipleMatchBody:
        'More than one patient shares this number. Please select the correct patient below before continuing:',
      singleMatchTitle: 'Matching Patient Found',
      selectPatientCta: 'Select This Patient',
      confirmProceedCta: 'Confirm & Open Patient Dashboard',
      storageErrorTitle: 'Could Not Search Patient Records',
      backendUnavailableError:
        'The local AarogyaPod backend server is unavailable. Start the FastAPI service and click Retry Search.',
      retrySearchCta: 'Retry Search',
      registeredOnLabel: 'Registered',
      patientIdLabel: 'Patient ID',
      villageLabel: 'Village / Locality',
      mobileLabel: 'Mobile',
      notProvided: 'Not provided',
    },
    patientDashboard: {
      noPatientTitle: 'No Patient Selected Yet',
      noPatientBody:
        'Register a new patient or find a returning patient first so your visit progress and reports can be tracked.',
      goToRegistrationCta: 'Go to Patient Registration',
      welcomePrefix: 'Welcome,',
      patientCardTitle: 'Active Patient Profile',
      patientIdLabel: 'Patient ID (UUID)',
      patientCodeLabel: 'Kiosk Short Code',
      preferredLanguageLabel: 'Preferred Language',
      registrationDateLabel: 'Registered On',
      villageLabel: 'Village / Locality',
      ageGenderLabel: 'Age & Gender',
      consentStatusLabel: 'Consent Status',
      consentVerifiedValue: 'Accepted',
      storageBadgeTitle: 'Stored in Local SQLite Database (FastAPI)',
      storageBadgeBody:
        'Persisted on this station via FastAPI and SQLite. Cloud Supabase synchronization arrives in Milestones 4 & 8.',
      workflowTitle: 'Screening Workflow Progress',
      workflowNoScreeningNote:
        'Registration is complete. No vital sign measurements, symptom analysis, or medical screening has been performed yet.',
      statusCompleted: 'Completed',
      statusNotStarted: 'Not Started',
      steps: [
        {
          id: 'registration',
          title: 'Patient Registration & Consent',
          detail: 'Basic profile and explicit consent saved locally.',
        },
        {
          id: 'symptoms',
          title: 'Multilingual Symptom Collection',
          detail: 'Voice/text intake scheduled for Milestones 6 & 7.',
        },
        {
          id: 'vitals',
          title: 'Vital Sign Measurements',
          detail: 'ESP32 sensors & simulation scheduled for Milestone 5.',
        },
        {
          id: 'assessment',
          title: 'Preliminary Screening Summary',
          detail: 'Hybrid AI & safety rules scheduled for Milestones 6 & 8.',
        },
        {
          id: 'report',
          title: 'Digital Health Report',
          detail: 'Downloadable report scheduled for Milestone 9.',
        },
      ],
      nextStepsTitle: 'Next Step Navigation',
      startSymptomsCta: 'Go to Symptoms Screen (Blueprint)',
      startVitalsCta: 'Start Vital Monitoring',
      viewReportBlueprintCta: 'View Report Screen (Blueprint)',
      switchPatientCta: 'Switch or Register Another Patient',
      yearsSuffix: 'years',
    },
    adminDashboard: {
      title: 'Station Diagnostics, Sync & Staff Access',
      subtitle:
        'Monitor local SQLite, FastAPI backend, Supabase cloud status, and synchronize pending offline records.',
      noPatientLoginBanner:
        'Patient walk-up screening NEVER requires login. Staff sign-in below protects management metrics and cloud sync only.',
      refreshStatusCta: 'Refresh Status',
      refreshingLabel: 'Refreshing...',
      backendCardTitle: 'Local FastAPI Backend',
      localDbCardTitle: 'Local SQLite Database',
      cloudCardTitle: 'Supabase Cloud',
      syncQueueCardTitle: 'Sync Outbox Queue',
      statusConnected: 'Connected',
      statusUnavailable: 'Unavailable',
      statusNotConfigured: 'Not Configured',
      pendingSyncLabel: 'Pending Sync',
      failedSyncLabel: 'Failed / Retry',
      syncedCountLabel: 'Synced',
      lastSyncLabel: 'Last Successful Sync',
      neverSyncedLabel: 'Not synced yet',
      staffAuthTitle: 'Staff Sign-In (Admin / Health Worker / Doctor)',
      staffAuthSubtitle:
        'Sign in with your Supabase staff account to view facility metrics and trigger cloud synchronization.',
      emailLabel: 'Staff Email',
      passwordLabel: 'Password',
      showPasswordLabel: 'Show password',
      hidePasswordLabel: 'Hide password',
      signInCta: 'Sign In as Staff',
      signingInLabel: 'Signing In...',
      signOutCta: 'Log Out',
      signedInAsLabel: 'Signed in as',
      facilityLabel: 'Facility Scope',
      globalScopeLabel: 'All Facilities (Global Admin)',
      roles: {
        admin: 'Administrator',
        healthcare_worker: 'Healthcare Worker',
        doctor: 'Doctor',
      },
      syncNowCta: 'Sync Pending Records Now',
      syncingNowLabel: 'Synchronizing...',
      doctorSyncNotice:
        'Doctors can review metrics here. Only Healthcare Workers or Administrators can trigger station cloud sync.',
      totalPatientsLabel: 'Local Patients in Scope',
      auditLogsTitle: 'Recent PII-Free Audit Log',
      auditActionCol: 'Action',
      auditRoleCol: 'Role',
      auditResourceCol: 'Resource',
      auditTimeCol: 'Time (UTC)',
      noAuditLogsLabel: 'No audit events recorded yet.',
      sessionExpiredError: 'Your staff session has expired or is invalid. Please sign in again.',
      invalidCredentialsError: 'Invalid staff email or password.',
      cloudAuthUnavailableError:
        'Staff authentication requires Supabase Cloud credentials to be configured on the backend.',
      validationCredentialsError: 'Please enter a valid staff email and password (at least 6 characters).',
    },
    vitalMonitoring: {
      title: 'Vital Sign Monitoring',
      subtitle: 'Monitor heart rate, SpO2, and body temperature using the software simulation engine.',
      noPatientTitle: 'Select or Register a Patient First',
      noPatientBody:
        'Please complete patient registration or returning-patient lookup before starting vital monitoring.',
      goToRegistrationCta: 'Go to Patient Registration',
      activePatientLabel: 'Active Patient',
      simulationBannerTitle: 'SIMULATION MODE — NOT REAL PATIENT MEASUREMENTS',
      simulationBannerBody:
        'Readings shown on this screen are generated by the software sensor simulator for development and testing. Do not use simulated readings for medical decisions.',
      deviceStatusTitle: 'Sensor & Device Status',
      providerLabel: 'Provider',
      providerSimulated: 'Software Simulator',
      providerEsp32: 'ESP32 USB Serial',
      deviceIdLabel: 'Device ID',
      connectionLabel: 'Connection',
      connectionStates: {
        connected: 'Connected',
        disconnected: 'Disconnected',
        paused: 'Paused',
      },
      sensorsHeading: 'Sensor Modules',
      sensorNames: {
        max30102: 'MAX30102 (HR & SpO2)',
        ds18b20: 'DS18B20 (Temperature)',
        blood_pressure: 'Blood Pressure Monitor',
        emergency_button: 'Emergency Push Button',
      },
      sensorStates: {
        available: 'Available',
        unavailable: 'Unavailable',
        poor_signal: 'Poor Signal',
        not_integrated: 'Not Integrated',
      },
      controlsTitle: 'Monitoring Controls',
      scenarioLabel: 'Simulation Scenario',
      scenarios: {
        normal: 'Normal Plausible Vitals',
        poor_signal: 'Poor Sensor Signal',
        sensor_unavailable: 'Sensor Unavailable',
        disconnected: 'Disconnected Device',
      },
      startMonitoringCta: 'Start Simulated Monitoring',
      stopMonitoringCta: 'Stop Monitoring',
      startingLabel: 'Starting...',
      stoppingLabel: 'Stopping...',
      streamStatusLabel: 'Data Stream',
      streamLive: 'Live WebSocket Stream Active',
      streamFallback: 'WebSocket Disconnected — Using REST Fallback',
      streamIdle: 'Monitoring Stopped',
      signalQualityLabel: 'Signal Quality',
      signalStates: {
        good: 'Good',
        fair: 'Fair',
        poor: 'Poor',
        unavailable: 'Unavailable',
      },
      lastMeasuredLabel: 'Last Reading',
      noMeasurementYet: 'No readings recorded in this session yet.',
      cards: {
        heartRateTitle: 'Heart Rate',
        heartRateHint: 'Pulse rate (MAX30102 simulator)',
        spo2Title: 'Blood Oxygen (SpO2)',
        spo2Hint: 'Oxygen saturation (MAX30102 simulator)',
        temperatureTitle: 'Body Temperature',
        temperatureHint: 'Surface/body temperature (DS18B20 simulator)',
        bpTitle: 'Blood Pressure',
        bpUnavailableText: 'Not Available',
        bpHint: 'BP hardware is not integrated yet. Simulated BP values are never fabricated.',
      },
      metricStatuses: {
        valid: 'Valid',
        unavailable: 'Unavailable',
        poor_signal: 'Poor Signal',
        error: 'Error',
        not_available: 'Not Available',
      },
      simulatedBadge: 'SIMULATED',
      historyTitle: 'Recent Measurements',
      historyEmpty: 'Start simulated monitoring to capture and store measurements in SQLite.',
      historyCols: {
        time: 'Measured At',
        heartRate: 'Heart Rate',
        spo2: 'SpO2',
        temperature: 'Temperature',
        bloodPressure: 'Blood Pressure',
        quality: 'Quality',
        source: 'Source',
      },
      emergencySectionTitle: 'Emergency Push Button (Simulated)',
      emergencySectionDesc:
        'Test emergency-button event recording for this station. This records an event in local SQLite only.',
      emergencyTriggerCta: 'Trigger Simulated Emergency',
      emergencyTriggeringLabel: 'Recording Alert...',
      emergencyRecordedTitle: 'Simulated Emergency Event Recorded',
      emergencyNoticeNoExternalDispatch:
        'Emergency services have NOT been contacted. This is a local software simulation event.',
      emergencyTimestampLabel: 'Triggered At',
      emergencyAcknowledgeLocalCta: 'Acknowledge Alert Notice',
      emergencyLocalAckDone: 'Alert acknowledged on station display.',
      backendUnavailableError:
        'Unable to reach the local FastAPI server. Start the backend and try again.',
      loadHistoryError: 'Could not load measurement history.',
    },
    symptomAssessment: {
      noPatientTitle: 'Select or Register a Patient First',
      noPatientBody:
        'Please complete walk-up patient registration or returning-patient lookup before starting symptom assessment.',
      goToRegistrationCta: 'Go to Patient Registration',
      activePatientLabel: 'Active Patient',
      progressLabel: 'Screening Progress',
      stepOfLabel: 'Step',
      backCta: 'Back',
      continueCta: 'Continue',
      editCta: 'Change',
      submitCta: 'Submit Symptom Assessment',
      submittingLabel: 'Generating Preliminary Summary...',
      startNewCta: 'Start Another Assessment',
      goToVitalsCta: 'Open Vital Monitoring',
      offlineBannerTitle: 'Offline Screening Mode Active',
      offlineBannerBody:
        'Internet is unavailable or simulated offline. Your answers are processed locally using deterministic rules and saved in SQLite without external AI.',
      preliminaryDisclaimer:
        'This is a preliminary screening assessment, not a medical diagnosis. Please consult a qualified healthcare professional for medical advice.',
      demonstrationNotice:
        'Software demonstration rule set (NOT_CLINICALLY_VALIDATED). Clinician approval is required prior to clinical deployment.',
      voiceReadyNote:
        'Voice input support in Kannada, English, and Hindi is planned for Milestone 7; you can tap options and optionally type notes below.',
      steps: {
        introTitle: 'Let us understand how you are feeling.',
        introBody:
          'You will answer a few simple questions about your symptoms, how long they have lasted, and whether you have warning signs. No login is required.',
        introStartCta: 'Begin Symptom Questions',
        symptomsTitle: 'What problem are you experiencing today?',
        symptomsHint: 'Tap one or more problems below that match how you feel.',
        symptomsCoverageNote:
          'Note: This simple list helps guide preliminary screening and does not cover every possible medical condition.',
        freeTextLabel: 'Optional description in your own words',
        freeTextHint: 'You may add extra details if helpful (optional).',
        durationTitle: 'How long have you been experiencing this?',
        durationHint: 'Choose the closest time range.',
        severityTitle: 'How severe is the problem?',
        severityHint: 'Select the option that best matches how strong it feels.',
        severitySafetyNote:
          'Severity alone does not decide whether a problem is safe; other warning signs are checked separately.',
        progressionTitle: 'How is the problem changing?',
        progressionHint: 'Tell us whether your symptoms are improving, staying similar, or worsening.',
        additionalTitle: 'Please check these important warning questions.',
        additionalHint:
          'Answer based on what you feel right now. Answering "No" does not guarantee there are no other risks.',
        additionalNonAssumptionNote:
          'If you feel unsure, choose "Not sure" so a healthcare professional can review.',
        reviewTitle: 'Review Your Answers',
        reviewHint: 'Check your responses before submitting. You can go back to change any section.',
        resultTitle: 'Preliminary Screening Summary',
        resultSubtitle: 'Structured screening overview for you and the attending healthcare worker.',
      },
      categories: {
        fever: 'Fever or feeling hot',
        cough: 'Cough',
        difficulty_breathing: 'Difficulty breathing',
        headache: 'Headache',
        chest_discomfort: 'Chest discomfort',
        stomach_pain: 'Stomach pain',
        vomiting: 'Vomiting',
        dizziness: 'Dizziness',
        weakness: 'Weakness or tiredness',
        body_pain: 'Body pain',
        other: 'Other',
      },
      durations: {
        today: 'Started today',
        '1_2_days': '1–2 days',
        '3_7_days': '3–7 days',
        more_than_week: 'More than a week',
        more_than_month: 'More than a month',
        not_sure: 'Not sure',
      },
      severities: {
        mild: 'Mild',
        moderate: 'Moderate',
        severe: 'Severe',
        very_severe: 'Very severe',
        not_sure: 'Not sure',
      },
      progressions: {
        getting_better: 'Getting better',
        staying_same: 'Staying the same',
        getting_worse: 'Getting worse',
        comes_and_goes: 'Comes and goes',
        not_sure: 'Not sure',
      },
      followUps: {
        has_difficulty_breathing: 'Is there difficulty breathing?',
        has_chest_discomfort: 'Is there chest discomfort or pain?',
        lost_consciousness: 'Have you fainted or lost consciousness?',
        repeated_vomiting: 'Are you experiencing repeated vomiting?',
        severe_weakness: 'Are you experiencing severe weakness?',
      },
      followUpAnswers: {
        yes: 'Yes',
        no: 'No',
        not_sure: 'Not sure',
      },
      validation: {
        selectSymptomRequired: 'Please select at least one symptom option to continue.',
        selectDurationRequired: 'Please choose how long this problem has lasted.',
        selectSeverityRequired: 'Please choose how severe the problem feels.',
        selectProgressionRequired: 'Please choose how the symptoms are changing.',
        backendUnavailable: 'Unable to submit symptom assessment to the local backend server.',
      },
      riskLabels: {
        emergency_attention: 'Emergency Attention Recommended',
        urgent_medical_review: 'Urgent Medical Review Recommended',
        routine_medical_review: 'Routine Medical Review Recommended',
        insufficient_information: 'Insufficient Information — Needs In-Person Review',
      },
      emergencyWarningTitle: 'Immediate Attention Advised',
      emergencyWarningBody:
        'Please seek immediate in-person help from a qualified healthcare professional or local emergency service right away. Note: This kiosk has NOT contacted emergency services automatically.',
      aiStatusTitle: 'Symptom Text Processing Status',
      aiStatuses: {
        not_requested: 'Local deterministic assessment completed (no free-text AI step needed).',
        offline_skipped: 'Completed locally offline; Gemini AI extraction skipped.',
        api_key_missing: 'Completed with local deterministic fallback (Gemini API key not configured).',
        completed: 'Optional Gemini free-text extraction assisted summary; deterministic safety engine governed urgency.',
        timeout: 'Gemini timed out; local deterministic fallback completed safely.',
        unavailable: 'Gemini unavailable; local deterministic fallback completed safely.',
        rate_limited: 'Gemini rate limit reached; local deterministic fallback completed safely.',
        auth_failed: 'Gemini authentication failed; local deterministic fallback completed safely.',
        invalid_output: 'Gemini response rejected by validator; local deterministic fallback completed safely.',
      },
      aiSummaryHeading: 'AI-Extracted Description Summary (Non-Diagnostic)',
      aiMissingInfoHeading: 'Unclear Details Flagged for Healthcare Worker',
      resultSections: {
        reportedSymptoms: 'Symptoms Reported',
        freeTextNote: 'Patient Description',
        duration: 'Duration',
        severity: 'Severity',
        progression: 'Symptom Progression',
        followUpSigns: 'Warning Sign Checks',
        vitalsContext: 'Vital Measurements Context',
        vitalsUnavailable: 'Vital measurements are not available.',
        vitalsSimulatedWarning: 'Demonstration data — not real patient measurements.',
        vitalsTimestamp: 'Measured At',
        vitalsSource: 'Source',
        recommendedNextStep: 'Recommended Next Step',
        triggeredRules: 'Triggered Safety Rules & Governance',
        limitations: 'Important Limitations',
        assessedAt: 'Assessed At',
        modeOffline: 'Completed Offline (SQLite)',
        modeOnline: 'Station Connected Mode',
        geminiUsedYes: 'Gemini Used: Yes (Extraction Only)',
        geminiUsedNo: 'Gemini Used: No',
        reviewStatusLabel: 'Healthcare Worker Review Status',
      },
      reviewStatuses: {
        pending_review: 'Pending Review',
        reviewed: 'Reviewed',
        referred: 'Referred',
        follow_up_required: 'Follow-Up Required',
      },
      staffReview: {
        sectionTitle: 'Preliminary Symptom Assessments (Staff Review)',
        sectionSubtitle: 'Facility-scoped review queue. Review status and notes require authenticated staff.',
        emptyList: 'No symptom assessments recorded for this facility scope yet.',
        refreshCta: 'Refresh Assessments',
        noteLabel: 'Professional Review Note',
        statusLabel: 'Review Decision',
        saveReviewCta: 'Save Review',
        savingReviewLabel: 'Saving Review...',
        savedNotice: 'Review status and note saved.',
        ruleIdsLabel: 'Rule IDs',
        reviewedByLabel: 'Reviewed By Staff ID',
      },
    },
    voiceAssistant: {
      panelTitle: 'Multilingual Voice Assistant',
      panelSubtitle:
        'Listen to instructions or speak your answer, then confirm or correct before saving. Manual tap/text input is always available.',
      localeBadgePrefix: 'Voice Locale',
      languageSelectorLabel: 'Voice Language',
      languageReadyLabel: 'Browser speech voice detected',
      languageNoVoiceLabel: 'No voice installed in browser for this language; text instructions shown',
      safetyRuleNotice:
        'Confirmed voice answers only fill in your responses below. Preliminary safety checks always use the deterministic assessment rules.',
      consentTitle: 'Voice & Microphone Privacy Consent',
      consentBody:
        'Your browser speech recognition service may process microphone audio over an external network when online. AarogyaPod never stores raw audio recordings, never logs transcripts, and never sends your name, phone number, or patient code with speech requests.',
      consentAllowCta: 'Allow Voice Assistant',
      consentDeclineCta: 'Decline & Use Manual Input',
      consentGrantedStatus: 'Voice consent granted for this session.',
      consentDeclinedStatus:
        'External voice processing declined. You can complete all steps using touch and text below.',
      listenInstructionCta: 'Listen to Question',
      repeatInstructionCta: 'Repeat',
      stopSpeakingCta: 'Stop Audio',
      startListeningCta: 'Speak Your Answer',
      stopListeningCta: 'Stop Listening',
      cancelListeningCta: 'Cancel',
      switchManualCta: 'Switch to Manual Input',
      listeningLabel: 'Listening now — speak clearly into the microphone...',
      speakingLabel: 'Speaking guidance aloud...',
      idleLabel: 'Voice assistant ready (optional).',
      micPermissionLabel: 'Microphone permission',
      permissionStates: {
        granted: 'Granted',
        denied: 'Denied',
        prompt: 'Will ask browser permission',
        unknown: 'Browser managed',
      },
      recognizedHeading: 'Recognized Speech (Pending Confirmation)',
      editTextLabel: 'Edit recognized text before confirming',
      suggestedMappingLabel: 'Suggested option from recognized speech',
      readBackPrefix: 'You said:',
      readBackSuffix: 'Please press Confirm Answer if correct, or choose Try Again or Edit Text.',
      ambiguousWarning:
        'Your spoken answer could not be matched clearly to a single choice. Please edit, repeat clearly, or tap a choice manually below.',
      confirmCta: 'Confirm',
      tryAgainCta: 'Try Again',
      editTextCta: 'Edit Text',
      confirmedNotice: 'Confirmed answer applied to this step.',
      followUpTargetLabel: 'Voice answer applies to warning question',
      errors: {
        UNSUPPORTED_BROWSER:
          'Speech recognition is not supported by this browser. Please tap or type your answer below.',
        PERMISSION_DENIED:
          'Microphone permission was denied. Please enable microphone access or switch to manual input below.',
        NO_MICROPHONE:
          'No microphone device was detected on this station. You can answer using touch and text below.',
        LANGUAGE_UNSUPPORTED:
          'Your browser reported that speech recognition for this language is unsupported. Please use touch or text input below.',
        NETWORK_ERROR:
          'Network error occurred during browser speech recognition. Please try again or use manual input.',
        OFFLINE_STT_UNAVAILABLE:
          'Offline mode active: browser speech recognition is unavailable offline. Tap or type your answers below.',
        TIMEOUT:
          'No speech finished before the listening timeout. Tap Speak Your Answer to try again or use manual input.',
        EMPTY_RESULT:
          'No clear words were heard. Please speak closer to the microphone, try again, or use manual input.',
        USER_CANCELLED: 'Listening cancelled. You can speak again anytime or answer manually below.',
        TTS_UNAVAILABLE:
          'Spoken playback is unavailable in this browser. Read the question instructions shown on screen.',
        TTS_VOICE_UNAVAILABLE:
          'No voice pack is available on this device for the selected language. Spoken audio was skipped without substituting another language.',
        AUTOPLAY_BLOCKED:
          'Browser paused automatic speech playback. Tap "Enable Robot Voice" once to unlock audio.',
        RECOGNITION_FAILED:
          'Could not capture voice input cleanly. Please try again or switch to manual input.',
      },
      stepSpokenPrompts: {
        intro:
          'Welcome. We will ask simple questions about how you feel. You can tap Begin Symptom Questions or speak in English, Kannada, or Hindi.',
        symptoms:
          'What health problem are you experiencing today? For example, fever, cough, headache, stomach pain, or difficulty breathing.',
        duration:
          'How long have you had this problem? Say started today, one to two days, three to seven days, more than a week, more than a month, or not sure.',
        severity:
          'How severe does this problem feel? Say mild, moderate, severe, very severe, or not sure.',
        progression:
          'How is your problem changing? Say getting better, staying the same, getting worse, comes and goes, or not sure.',
        additional:
          'Please answer the selected warning question by saying yes, no, or not sure.',
      },
    },
    screeningReport: {
      screenTitle: 'Digital Health Screening Report',
      screenSubtitle: 'Structured preliminary record of your station visit, vitals, and symptom screening.',
      noPatientTitle: 'Select or Register a Patient First',
      noPatientBody:
        'Please complete walk-up patient registration or returning-patient lookup before opening screening reports.',
      goToRegistrationCta: 'Go to Patient Registration',
      incompleteSessionTitle: 'Screening Session Incomplete',
      incompleteSessionBody:
        'Please complete the guided Symptom Assessment step first. Reports are generated only after symptom screening is completed so incomplete sessions are never misrepresented.',
      goToSymptomsCta: 'Complete Symptom Assessment',
      generateReportCta: 'Generate Screening Report',
      generatingLabel: 'Assembling Screening Report...',
      refreshReportCta: 'Refresh Status',
      printReportCta: 'Print / Save A4 PDF',
      downloadJsonCta: 'Download JSON',
      downloadHtmlCta: 'Download Printable HTML',
      backToDashboardCta: 'Back to Patient Home',
      backendError: 'Unable to load or generate the screening report from the local station server.',
      reportCodeLabel: 'Report Code',
      generatedAtLabel: 'Generated',
      syncStatusLabel: 'Cloud Sync',
      syncStatuses: {
        pending: 'Pending Cloud Sync (Saved Locally)',
        synced: 'Synced to Cloud',
      },
      reportStatuses: {
        completed: 'Screening Completed',
        completed_partial_vitals: 'Completed (Partial / No Vitals)',
      },
      partialVitalsNotice:
        'Some or all vital measurements were unavailable in this session; available screening details are shown honestly without fabricated values.',
      disclaimerTitle: 'Important Screening Disclaimer',
      medicalDisclaimer:
        'This report provides preliminary screening information only. It is not a medical diagnosis or a substitute for consultation with a qualified healthcare professional.',
      sections: {
        patientTitle: 'A. Patient Information',
        patientName: 'Full Name',
        patientCode: 'Patient Code',
        age: 'Age',
        gender: 'Gender',
        village: 'Village / Location',
        preferredLanguage: 'Preferred Language',
        screeningDate: 'Screening Date',
        screeningTime: 'Screening Time',
        vitalsTitle: 'B. Vital Measurements',
        metricCol: 'Measurement',
        valueCol: 'Value',
        classificationCol: 'Source Status',
        sourceCol: 'Device / Source',
        timestampCol: 'Measured At',
        bpLabel: 'Blood Pressure',
        symptomsTitle: 'C. Symptom Assessment Summary',
        selectedSymptoms: 'Reported Symptoms',
        freeText: 'Patient Note',
        voiceConfirmedLabel: 'Confirmed Voice Input',
        voiceYes: 'Yes (Confirmed by patient)',
        voiceNo: 'No (Touch / text input)',
        assessmentTime: 'Assessed At',
        preliminaryTitle: 'D. Preliminary Screening Result',
        classificationLabel: 'Preliminary Classification',
        validationStatusLabel: 'Clinical Rule Status',
        recommendedNextStep: 'Recommended Next Step',
        ruleIdsLabel: 'Triggered Rules',
        limitationsLabel: 'Screening Limitations',
        reviewTitle: 'E. Healthcare Worker Review',
        unreviewedNotice: 'Not yet reviewed by a healthcare professional.',
        reviewedByLabel: 'Reviewed By',
        reviewedAtLabel: 'Reviewed At',
        commentsLabel: 'Staff Comments',
        followUpLabel: 'Follow-Up Recommendation',
      },
      classifications: {
        REAL: 'REAL (Sensor Hardware)',
        SIMULATED: 'SIMULATED (Software Demo)',
        UNAVAILABLE: 'UNAVAILABLE',
        INVALID: 'INVALID (Failed Validation)',
      },
    },
    healthRecord: {
      title: 'Patient Health Record (Staff View)',
      subtitle: 'Chronological reports, vital measurements, symptom assessments, and staff reviews strictly scoped to your facility.',
      selectPatientPrompt: 'Select a screening report below or enter a patient UUID from your facility to view their complete record.',
      searchPlaceholder: 'Enter Patient UUID (from facility roster)',
      loadRecordCta: 'Open Patient Health Record',
      loadingLabel: 'Loading Patient Health Record...',
      emptyReports: 'No completed screening reports recorded for this facility yet.',
      emptyVitals: 'No vital measurements recorded for this patient.',
      emptyAssessments: 'No symptom assessments recorded for this patient.',
      reportsHeading: 'Previous Screening Reports',
      vitalsHeading: 'Historical Vital Measurements',
      assessmentsHeading: 'Previous Symptom Assessments',
      openReportCta: 'Inspect Report',
      reviewFormTitle: 'Record Healthcare Worker / Doctor Review',
      reviewStatusLabel: 'Review Status',
      reviewNoteLabel: 'Staff Comments',
      followUpLabel: 'Follow-Up Recommendation',
      saveReviewCta: 'Save Report Review',
      savingReviewLabel: 'Saving Review...',
      reviewSavedNotice: 'Screening report review saved and queued for sync.',
      loadError: 'Unable to load facility reports or patient health record.',
      patientCodeFilterLabel: 'Patient',
    },
    voiceKiosk: {
      robotName: 'Aarogya Mitra',
      staffAccessCta: 'Staff Console',
      manualFallbackViewCta: 'Switch to Manual Step Forms',
      returnToAssistantCta: 'Return to Robot Assistant',
      startVoiceSessionCta: 'Start Voice Checkup',
      tapToSpeakCta: 'Tap to Speak',
      stopListeningCta: 'Stop Listening',
      repeatPromptCta: 'Repeat',
      confirmAnswerCta: 'Confirm',
      tryAgainCta: 'Try Again',
      editTextCta: 'Correct Text',
      typeInsteadCta: 'Type Instead',
      skipOptionalCta: 'Skip (Optional)',
      yesCta: 'Yes',
      noCta: 'No',
      notSureCta: 'Not Sure',
      newVisitCta: 'First Visit (New Patient)',
      returningVisitCta: 'Visited Before (Returning)',
      continueToAssessmentCta: 'Generate Screening Report',
      finishSessionCta: 'Finish & Clear Session',
      stillTherePrompt: 'Are you still here? Tap below to continue or safely end this visit.',
      stayHereCta: 'Yes, Continue Visit',
      endSessionNowCta: 'End Visit & Clear Screen',
      textSizeLargeCta: 'Larger Text',
      highContrastCta: 'High Contrast',
      muteAudioCta: 'Mute Voice',
      unmuteAudioCta: 'Unmute Voice',
      enableAudioRecoveryCta: 'Tap to Enable Robot Voice',
      audioAutoplayNotice: 'Browser paused automatic voice playback. Tap "Enable Robot Voice" once.',
      cameraPresenceLabel: 'Presence Sensor',
      cameraStates: {
        active: 'Monitoring Locally',
        visitorPresent: 'Visitor Present',
        paused: 'Camera Paused (Tap Start Anytime)',
        unavailable: 'Camera Unavailable (Manual Mode)',
        denied: 'Camera Permission Off',
      },
      privacyCameraBadge: 'Local presence only — no face recognition, photos, or video uploads.',
      micReadyLabel: 'Microphone Ready',
      micListeningLabel: 'Listening now... speak clearly',
      speakingLabel: 'Robot is speaking...',
      voiceOutputUnavailableHint: 'Spoken voice pack is unavailable for this language in your browser — please read the large screen text.',
      robotStates: {
        IDLE: 'Ready for Visitor',
        VISITOR_DETECTED: 'Visitor Approached',
        GREETING: 'Welcoming Visitor',
        LANGUAGE_SELECTION: 'Choose Language',
        LISTENING: 'Listening',
        PROCESSING: 'Understanding Answer',
        SPEAKING: 'Speaking',
        ASKING_QUESTION: 'Waiting for Your Answer',
        MEASUREMENT_GUIDANCE: 'Sensor Measurement Guide',
        ASSESSMENT: 'Preparing Screening',
        RESULT_EXPLANATION: 'Explaining Preliminary Result',
        ERROR: 'Needs Attention',
        SESSION_ENDING: 'Closing Visit Safely',
      },
      stageProgressLabels: {
        welcome: 'Welcome',
        language: 'Language',
        symptoms: 'Symptoms',
        detailsConsent: 'Details & Consent',
        vitals: 'Measurements',
        report: 'Report',
      },
      prompts: {
        idle: 'Namaste! Walk closer or tap Start Voice Checkup whenever you are ready.',
        greeting: 'Namaste! Welcome to AarogyaPod. I am Aarogya Mitra, your health screening assistant.',
        chooseLanguage: 'Which language do you prefer? Kannada, Hindi, or English?',
        askSymptoms: 'Tell me in your own words: what health problem are you having today?',
        confirmSymptomsTemplate: 'I heard: {summary}. Is that right?',
        patientMode: 'Is this your first visit here, or have you visited AarogyaPod before?',
        returningLookup: 'Please tell or type your 10-digit mobile number or Patient Code.',
        askName: 'What is your full name?',
        askAge: 'How old are you (in years)?',
        askGender: 'Please tell or select your gender: Female, Male, or Other.',
        askVillage: 'Which village or town are you from?',
        askMobile: 'If you have a 10-digit mobile number, you can share it now, or tap Skip.',
        askConsent: 'Do you clearly give consent to save this screening information locally and share with authorized health staff?',
        vitalsGuidance:
          'Please enter the vital measurement details below, or leave them blank if not measured.',
        generatingReport: 'Thank you. I am preparing your preliminary screening report safely.',
        reportReady: 'Your screening report is ready below. Please review the notice and next steps.',
        sessionEnding: 'Thank you for visiting AarogyaPod. Wishing you good health!',
        confirmHeardPrefix: 'Did you mean:',
        unclearRetry: 'Sorry, I could not match that clearly. Please try again or tap an option below.',
      },
      spokenReportIntro: 'Screening summary for {name}: Preliminary category is',
      spokenReportSimulatedNote: 'Vital readings were generated in software simulation mode and are not real patient measurements',
      spokenReportRealNote: 'Sensor measurements from this session are included',
      spokenReportUnavailableNote: 'Vital sensor measurements were not available during this visit',
      conversationLogTitle: 'Conversation Transcript',
      typePlaceholder: 'Or type your answer here...',
      sendTypedCta: 'Send',
      consentConfirmCta: 'Yes, I Consent & Save Record',
    },
    staffSetup: {
      title: 'Staff Kiosk Hardware & Voice Setup',
      subtitle: 'Configure local presence camera, browser audio activation, microphone check, and per-language speech diagnostics.',
      audioSectionTitle: '1. Browser Audio Activation & Speaker Test',
      activateAudioCta: 'Activate Kiosk Audio',
      audioActiveBadge: 'Audio Activated',
      audioNotActivatedBadge: 'Tap Activate Before Unattended Greeting',
      cameraSectionTitle: '2. Local Camera Presence Sensor',
      enableCameraCta: 'Enable Local Camera Presence',
      disableCameraCta: 'Disable Camera & Release Tracks',
      cameraPrivacyDisclosure: 'Privacy guarantee: Camera runs strictly locally via coarse luminance motion. No facial recognition, no photos saved, and zero frames sent to cloud/AI.',
      micTestCta: 'Test Microphone Access',
      micWorkingBadge: 'Microphone Verified',
      speakerTestCta: 'Test Voice',
      voiceAvailabilityTitle: '3. Language Speech & TTS Availability',
      voiceAvailableLabel: 'Voice Installed',
      voiceMissingLabel: 'No TTS Voice in Browser',
      resetSessionCta: 'Force Reset Patient Session',
      sessionResetNotice: 'Active patient session cleared cleanly from kiosk state.',
      openClassicFallbackCta: 'Open Classic Step Screens (Manual Staff Assist)',
    },
    careGuidance: {
      sectionTitle: 'Clinician-Approved Care Guidance',
      noGuidanceNotice: 'No clinician-approved care instructions or medicines attached yet.',
      doctorApprovedBadge: 'Doctor Approved',
      clinicianLabel: 'Approved By',
      recommendationLabel: 'Approved Instructions',
      medicineLabel: 'Prescribed Medicine',
      dosageLabel: 'Dosage',
      durationLabel: 'Duration',
      safetyVerifiedNote: 'Allergy & contraindication review completed by clinician.',
      readOnlyPatientNotice: 'Read-only display. Only authorized doctors may prescribe or approve medications.',
      doctorFormTitle: 'Author Clinician Care Guidance / Prescription (Doctors Only)',
      allergyCheckedLabel: 'Allergy review completed',
      contraindicationCheckedLabel: 'Contraindication review completed',
      saveGuidanceCta: 'Approve & Attach Care Guidance',
      guidanceSavedNotice: 'Doctor-approved care guidance saved to patient record.',
      doctorOnlyNotice: 'Signed-in healthcare workers and admins may review reports, while only assigned doctors can author medication guidance.',
    },
    blueprints: {
      consultation: {
        title: 'Remote Doctor Consultation',
        subtitle: 'Request and join a remote consultation when internet is available.',
        milestoneTag: 'Scheduled in Milestone 9',
        plannedCapabilities: [
          'Real-time doctor availability check',
          'Consultation queue request linked to latest screening',
          'Clear unavailable status & offline screening advice when disconnected',
        ],
        offlineSupportNote: 'Online-only feature; safely displays offline status without blocking screening.',
      },
    },
  },
  kn: {
    brand: {
      name: 'ಆರೋಗ್ಯಪಾಡ್ (AarogyaPod)',
      tagline: 'ಸ್ಮಾರ್ಟ್ ಸ್ವಯಂಚಾಲಿತ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಕೇಂದ್ರ',
      stationLabel: 'ಕೇಂದ್ರ AAROGYAPOD_001',
    },
    common: {
      skipToContent: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
      backHome: 'ಮುಖಪುಟ',
      changeLanguage: 'ಭಾಷೆ',
      emergencyHelp: 'ತುರ್ತು ಸಹಾಯ',
      onlineLabel: 'ಆನ್‌ಲೈನ್',
      offlineLabel: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್',
      offlineSimulatorToggle: 'ಆಫ್‌ಲೈನ್ ಪರೀಕ್ಷೆ',
      autoNetworkLabel: 'ನೆಟ್‌ವರ್ಕ್: ಸ್ವಯಂ',
      forcedOfflineLabel: 'ನೆಟ್‌ವರ್ಕ್: ಪರೀಕ್ಷಾ ಆಫ್‌ಲೈನ್',
      safetyDisclaimerTitle: 'ವೈದ್ಯಕೀಯ ಸುರಕ್ಷತಾ ಸೂಚನೆ',
      safetyDisclaimerBody:
        'ಆರೋಗ್ಯಪಾಡ್ ಕೇವಲ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ತಪಾಸಣೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇದು ವೈದ್ಯರಲ್ಲ, ರೋಗ ನಿರ್ಣಯ ಅಥವಾ ಔಷಧಿ ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಅರ್ಹ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      milestoneBadgePrefix: 'ಮೈಲಿಗಲ್ಲು',
      foundationStatus: 'ವಿನ್ಯಾಸ ಸಿದ್ಧವಾಗಿದೆ — ಸೇವಾ ತರ್ಕ ಮುಂದಿನ ಹಂತದಲ್ಲಿ',
      goToScreen: 'ತೆರೆಯಿರಿ',
      previousScreen: 'ಹಿಂದೆ',
      nextScreen: 'ಮುಂದೆ',
      close: 'ಮುಚ್ಚಿ',
      requiredMarker: 'ಅಗತ್ಯ',
      optionalMarker: 'ಐಚ್ಛಿಕ',
      errorPrefix: 'ದೋಷ:',
      footerStatus: 'ಮೈಲಿಗಲ್ಲು 8: ತಪಾಸಣಾ ವರದಿ ಮತ್ತು ರೋಗಿಯ ಆರೋಗ್ಯ ದಾಖಲೆ',
    },
    nav: {
      welcome: 'ಸ್ವಾಗತ',
      language: 'ಭಾಷೆ',
      registration: 'ನೋಂದಣಿ',
      dashboard: 'ರೋಗಿ ಪುಟ',
      symptoms: 'ಲಕ್ಷಣಗಳು',
      vitals: 'ಪರೀಕ್ಷೆಗಳು',
      assessment: 'ವಿಶ್ಲೇಷಣೆ',
      report: 'ಆರೋಗ್ಯ ವರದಿ',
      consultation: 'ವೈದ್ಯರ ಸಲಹೆ',
      admin: 'ನಿರ್ವಹಣೆ',
    },
    welcome: {
      badge: 'ಸ್ಪರ್ಶ-ಸ್ನೇಹಿ ಆರೋಗ್ಯ ಕಿಯೋಸ್ಕ್',
      headline: 'ನಿಮ್ಮ ಹತ್ತಿರದಲ್ಲೇ ಸರಳ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ತಪಾಸಣೆ',
      subheadline:
        'ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಹಿಂದಿಯಲ್ಲಿ ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ತಿಳಿಸಿ, ಮೂಲಭೂತ ದೈಹಿಕ ಪರೀಕ್ಷೆಗಳನ್ನು ಮಾಡಿ ಮತ್ತು ಪ್ರಾಥಮಿಕ ವರದಿಯನ್ನು ಪಡೆಯಿರಿ — ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿದ್ದರೂ.',
      startScreeningCta: 'ಆರೋಗ್ಯ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      selectLanguageCta: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ (ಕನ್ನಡ / English / हिन्दी)',
      quickStepsTitle: 'ತಪಾಸಣೆಯ ಸರಳ ಹಂತಗಳು',
      steps: [
        {
          title: '1. ಭಾಷೆ ಆಯ್ಕೆ ಮತ್ತು ನೋಂದಣಿ',
          description: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ ಮತ್ತು ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಮೂಲ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
        },
        {
          title: '2. ಲಕ್ಷಣಗಳು ಮತ್ತು ದೈಹಿಕ ಪರೀಕ್ಷೆ',
          description: 'ಮಾತು ಅಥವಾ ಬರಹದ ಮೂಲಕ ಸಮಸ್ಯೆ ತಿಳಿಸಿ; ಹೃದಯ ಬಡಿತ, ಆಮ್ಲಜನಕ, ತಾಪಮಾನ ಮತ್ತು ಬಿಪಿ ಪರೀಕ್ಷಿಸಿ.',
        },
        {
          title: '3. ವರದಿ ಮತ್ತು ವೈದ್ಯರ ಸಂಪರ್ಕ',
          description: 'ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ವರದಿ ಪಡೆಯಿರಿ ಅಥವಾ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವೈದ್ಯರ ಸಲಹೆ ಕೇಳಿ.',
        },
      ],
      offlineReadyNote: 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಮೂಲ ತಪಾಸಣೆ ನಡೆಯುತ್ತದೆ ಮತ್ತು ಸಂಪರ್ಕ ಬಂದಾಗ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಂಕ್ ಆಗುತ್ತದೆ.',
    },
    languageScreen: {
      title: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      subtitle: 'ಎಲ್ಲಾ ಬಟನ್‌ಗಳು, ಸೂಚನೆಗಳು ಮತ್ತು ಪರದೆಯ ಪಠ್ಯಗಳು ತಕ್ಷಣವೇ ಬದಲಾಗುತ್ತವೆ.',
      activeLabel: 'ಆಯ್ಕೆಯಾಗಿದೆ',
      selectInstruction: 'ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಲು ಕೆಳಗಿನ ದೊಡ್ಡ ಬಾಕ್ಸ್ ಒತ್ತಿರಿ:',
      continueToWelcome: 'ಸ್ವಾಗತ ಪರದೆಗೆ ಹಿಂತಿರುಗಿ',
      continueToRegistration: 'ರೋಗಿ ನೋಂದಣಿಗೆ ಮುಂದುವರಿಯಿರಿ',
    },
    emergencyDialog: {
      title: 'ತುರ್ತು ಸಹಾಯ ಎಚ್ಚರಿಕೆ',
      description:
        'ರೋಗಿಗೆ ತೀವ್ರ ಎದೆ ನೋವು, ಉಸಿರಾಟದ ತೊಂದರೆ, ಮೂರ್ಛೆ ಅಥವಾ ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಬೇಕಾದಾಗ ಮಾತ್ರ ಇದನ್ನು ಬಳಸಿ.',
      callNotice:
        'ಮೈಲಿಗಲ್ಲು 5 ರಲ್ಲಿ, ಇದು ESP32 ತುರ್ತು ಬಟನ್‌ನೊಂದಿಗೆ ಸಂಪರ್ಕಗೊಂಡು ತಕ್ಷಣ ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸುತ್ತದೆ.',
      deviceInfo: 'ಕಿಯೋಸ್ಕ್ ಐಡಿ: AAROGYAPOD_001',
      confirmTrigger: 'ತುರ್ತು ಸೂಚನೆ ದೃಢೀಕರಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ — ಸುರಕ್ಷಿತವಾಗಿ ಹಿಂತಿರುಗಿ',
      recordedNote: 'ಮೈಲಿಗಲ್ಲು 1 ರಲ್ಲಿ ತುರ್ತು ಸೂಚನೆ ಸ್ಥಳೀಯವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ.',
    },
    patientEntry: {
      title: 'ರೋಗಿ ನೋಂದಣಿ ಮತ್ತು ಹುಡುಕಾಟ',
      subtitle: 'ನೀವು ಮೊದಲ ಬಾರಿ ನೋಂದಾಯಿಸುತ್ತಿದ್ದೀರಾ ಅಥವಾ ಹಳೆಯ ರೋಗಿಯೇ ಎಂಬುದನ್ನು ಆರಿಸಿ.',
      newPatientTitle: 'ಹೊಸ ರೋಗಿ',
      newPatientDesc: 'ಮೂಲ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ, ಒಪ್ಪಿಗೆ ನೀಡಿ ಮತ್ತು ರೋಗಿ ಐಡಿ ಪಡೆಯಿರಿ.',
      returningPatientTitle: 'ಹಿಂದೆ ಬಂದಿರುವ ರೋಗಿ',
      returningPatientDesc: 'ರೋಗಿ ಐಡಿ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಹುಡುಕಿ.',
      storageNoticeTitle: 'ಸ್ಥಳೀಯ ಕೇಂದ್ರ ಸಂಗ್ರಹಣೆ (FastAPI + SQLite)',
      storageNoticeBody:
        'ರೋಗಿ ದಾಖಲೆಗಳು ಮತ್ತು ಒಪ್ಪಿಗೆಯನ್ನು ಸ್ಥಳೀಯ FastAPI ಬ್ಯಾಕೆಂಡ್ ಪರಿಶೀಲಿಸಿ SQLite ನಲ್ಲಿ ಉಳಿಸುತ್ತದೆ. ಕ್ಲೌಡ್ Supabase ಸಿಂಕ್ ಮೈಲಿಗಲ್ಲು 4 ಮತ್ತು 8 ರಲ್ಲಿ ಬರಲಿದೆ.',
      activeSessionBanner: 'ಸಕ್ರಿಯ ರೋಗಿ ಸೆಷನ್ ಲೋಡ್ ಆಗಿದೆ:',
      openDashboardCta: 'ರೋಗಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
    },
    registrationForm: {
      heading: 'ಹೊಸ ರೋಗಿಯ ವಿವರಗಳು',
      subheading: 'ಕೇವಲ ಅಗತ್ಯ ಪ್ರಾಥಮಿಕ ವಿವರಗಳನ್ನು ಮಾತ್ರ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ. ಅಗತ್ಯ ಗುರುತಿನ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNameHint: 'ರೋಗಿಯ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳು).',
      ageModeLegend: 'ವಯಸ್ಸು ಅಥವಾ ಜನ್ಮ ದಿನಾಂಕ',
      ageModeYearsOption: 'ವಯಸ್ಸು ನಮೂದಿಸಿ (ವರ್ಷಗಳಲ್ಲಿ)',
      ageModeDobOption: 'ಜನ್ಮ ದಿನಾಂಕ ನಮೂದಿಸಿ',
      ageYearsLabel: 'ವಯಸ್ಸು (ವರ್ಷಗಳು)',
      ageYearsHint: '0 ರಿಂದ 125 ರ ಒಳಗಿನ ಪೂರ್ಣ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      dobLabel: 'ಜನ್ಮ ದಿನಾಂಕ',
      dobHint: 'ಭವಿಷ್ಯದ ದಿನಾಂಕವಲ್ಲದ ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಆರಿಸಿ.',
      genderLegend: 'ಲಿಂಗ',
      genderOptions: {
        female: 'ಮಹಿಳೆ',
        male: 'ಪುರುಷ',
        other: 'ಇತರೆ',
        prefer_not_to_say: 'ತಿಳಿಸಲು ಇಷ್ಟವಿಲ್ಲ',
      },
      mobileLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      mobileHint: 'ಐಚ್ಛಿಕ. ಮುಂದಿನ ಭೇಟಿಯಲ್ಲಿ ಹುಡುಕಲು 10 ಅಂಕಿಯ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ (ಉದಾ: 9876543210).',
      villageLabel: 'ಗ್ರಾಮ / ಪಟ್ಟಣ / ಸ್ಥಳ',
      villageHint: 'ನಿಮ್ಮ ಗ್ರಾಮ, ವಾರ್ಡ್ ಅಥವಾ ಹತ್ತಿರದ ಪಟ್ಟಣದ ಹೆಸರು ನಮೂದಿಸಿ.',
      preferredLanguageLabel: 'ಆದ್ಯತೆಯ ಭಾಷೆ',
      preferredLanguageHint: 'ವರದಿ ಮತ್ತು ಕಿಯೋಸ್ಕ್ ಸೂಚನೆಗಳು ಈ ಭಾಷೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
      reviewConsentCta: 'ಒಪ್ಪಿಗೆ ಪರಿಶೀಲಿಸಿ ಮುಂದುವರಿಯಿರಿ',
      cancelCta: 'ರದ್ದುಮಾಡಿ',
      validationSummaryTitle: 'ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಕ್ಷೇತ್ರಗಳನ್ನು ಸರಿಪಡಿಸಿ:',
      errors: {
        fullNameRequired: 'ದಯವಿಟ್ಟು ರೋಗಿಯ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
        fullNameLength: 'ಪೂರ್ಣ ಹೆಸರು 2 ರಿಂದ 100 ಅಕ್ಷರಗಳ ನಡುವೆ ಇರಬೇಕು.',
        ageRequired: 'ದಯವಿಟ್ಟು ರೋಗಿಯ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ.',
        ageRange: 'ವಯಸ್ಸು 0 ರಿಂದ 125 ರ ಒಳಗಿನ ಪೂರ್ಣ ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು.',
        dobRequired: 'ದಯವಿಟ್ಟು ರೋಗಿಯ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ಆರಿಸಿ.',
        dobInvalid: 'ದಯವಿಟ್ಟು ಭವಿಷ್ಯದ ದಿನಾಂಕವಲ್ಲದ ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ.',
        genderRequired: 'ದಯವಿಟ್ಟು ಲಿಂಗ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ.',
        mobileInvalid: 'ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.',
        villageRequired: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಗ್ರಾಮ ಅಥವಾ ಸ್ಥಳದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
        villageLength: 'ಗ್ರಾಮ ಅಥವಾ ಸ್ಥಳದ ಹೆಸರು 2 ರಿಂದ 120 ಅಕ್ಷರಗಳ ನಡುವೆ ಇರಬೇಕು.',
      },
    },
    consent: {
      heading: 'ರೋಗಿಯ ಒಪ್ಪಿಗೆ ಮತ್ತು ಗೌಪ್ಯತಾ ಪರಿಶೀಲನೆ',
      subheading: 'ನೋಂದಣಿ ಉಳಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಮಾಹಿತಿಯನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಓದಿ.',
      patientReviewTitle: 'ಉಳಿಸಬೇಕಾದ ನೋಂದಣಿ ಸಾರಾಂಶ',
      explanationTitle: 'ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಬಳಸಲಾಗುತ್ತದೆ',
      points: [
        'ಆರೋಗ್ಯಪಾಡ್ ಮೂಲ ರೋಗಿ ವಿವರಗಳನ್ನು (ಹೆಸರು, ವಯಸ್ಸು/ಜನ್ಮ ದಿನಾಂಕ, ಲಿಂಗ, ಗ್ರಾಮ, ಐಚ್ಛಿಕ ಮೊಬೈಲ್) ಮತ್ತು ತಪಾಸಣಾ ಅಳತೆಗಳನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ.',
        'ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ತಪಾಸಣಾ ವರದಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಮತ್ತು ಭೇಟಿ ದಾಖಲೆಯನ್ನು ಇರಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.',
        'ಆರೋಗ್ಯಪಾಡ್ ಅರ್ಹ ವೈದ್ಯರಿಗೆ ಪರ್ಯಾಯವಲ್ಲ. ಇದು ಸ್ವತಂತ್ರವಾಗಿ ರೋಗ ನಿರ್ಣಯ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಔಷಧಿ ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ.',
        'ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಆನ್‌ಲೈನ್ AI/ಕ್ಲೌಡ್ ಸೇವೆಗಳು ಸಕ್ರಿಯಗೊಂಡಾಗ, ನಿಮ್ಮ ಒಪ್ಪಿಗೆ ಮತ್ತು ಸುರಕ್ಷತಾ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು ಸಂಬಂಧಿತ ಮಾಹಿತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಬಹುದು.',
      ],
      checkboxLabel:
        'ನಾನು ಈ ವಿವರಣೆಯನ್ನು ಓದಿ ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೇನೆ ಮತ್ತು ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ತಪಾಸಣೆಗಾಗಿ ನನ್ನ ಮೂಲ ವಿವರಗಳನ್ನು ಸಂಗ್ರಹಿಸಲು ಹಾಗೂ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೇನೆ.',
      checkboxRequiredError:
        'ನೋಂದಣಿಯನ್ನು ಉಳಿಸುವ ಮೊದಲು ನೀವು ಮೇಲಿನ ಒಪ್ಪಿಗೆ ಪೆಟ್ಟಿಗೆಯನ್ನು ಗುರುತಿಸಬೇಕು.',
      versionLabel: 'ಒಪ್ಪಿಗೆ ಆವೃತ್ತಿ',
      confirmAndSaveCta: 'ಒಪ್ಪಿಗೆ ದೃಢೀಕರಿಸಿ ಮತ್ತು ನೋಂದಣಿ ಪೂರ್ಣಗೊಳಿಸಿ',
      savingLabel: 'ನೋಂದಣಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
      backToEditCta: 'ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      cancelRegistrationCta: 'ನೋಂದಣಿ ರದ್ದುಮಾಡಿ',
      storageSaveError:
        'ಸ್ಥಳೀಯ ಬ್ಯಾಕೆಂಡ್ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ನೋಂದಣಿಯನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      backendUnavailableError:
        'ಸ್ಥಳೀಯ ಆರೋಗ್ಯಪಾಡ್ ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಸಂಪರ್ಕದಲ್ಲಿಲ್ಲ. FastAPI ಸೇವೆ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      validationSaveError:
        'ಕೆಲವು ನೋಂದಣಿ ವಿವರಗಳು ಸರ್ವರ್ ಪರಿಶೀಲನೆಯಲ್ಲಿ ವಿಫಲವಾಗಿವೆ. ದಯವಿಟ್ಟು ಹಿಂದೆ ಹೋಗಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      duplicateCodeError:
        'ಈ ಕೋಡ್ ಹೊಂದಿರುವ ರೋಗಿ ದಾಖಲೆ ಈಗಾಗಲೇ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    },
    returningPatient: {
      heading: 'ಹಳೆಯ ರೋಗಿಯನ್ನು ಹುಡುಕಿ',
      subheading: 'ನಿಮ್ಮ ರೋಗಿ ಐಡಿ (ಉದಾ: AP-XXXX-XXXX ಅಥವಾ UUID) ಅಥವಾ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ.',
      queryLabel: 'ರೋಗಿ ಐಡಿ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      queryHint: 'ನಿಮ್ಮ AP-... ಕೋಡ್, ಪೂರ್ಣ ರೋಗಿ UUID, ಅಥವಾ ನೋಂದಾಯಿತ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      searchCta: 'ರೋಗಿಯನ್ನು ಹುಡುಕಿ',
      searchingLabel: 'ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      clearSearchCta: 'ತೆರವುಗೊಳಿಸಿ',
      invalidQueryError: 'ಸರಿಯಾದ ರೋಗಿ ಐಡಿ (ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳು) ಅಥವಾ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      noMatchTitle: 'ಹೊಂದಾಣಿಕೆಯಾಗುವ ರೋಗಿ ಕಂಡುಬಂದಿಲ್ಲ',
      noMatchBody:
        'ಈ ಸಾಧನದಲ್ಲಿ ಆ ಐಡಿ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಹೊಂದುವ ಯಾವುದೇ ರೋಗಿ ದಾಖಲೆ ಇಲ್ಲ. ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಹೊಸ ರೋಗಿಯಾಗಿ ನೋಂದಾಯಿಸಿ.',
      switchToNewCta: 'ಹೊಸ ರೋಗಿಯಾಗಿ ನೋಂದಾಯಿಸಿ',
      multipleMatchTitle: 'ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ರೋಗಿಗಳು ಕಂಡುಬಂದಿದ್ದಾರೆ',
      multipleMatchBody:
        'ಈ ಸಂಖ್ಯೆಗೆ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ರೋಗಿಗಳು ನೋಂದಾಯಿತರಾಗಿದ್ದಾರೆ. ಮುಂದುವರಿಯುವ ಮೊದಲು ಸರಿಯಾದ ರೋಗಿಯನ್ನು ಆರಿಸಿ:',
      singleMatchTitle: 'ರೋಗಿಯ ದಾಖಲೆ ಕಂಡುಬಂದಿದೆ',
      selectPatientCta: 'ಈ ರೋಗಿಯನ್ನು ಆರಿಸಿ',
      confirmProceedCta: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು ರೋಗಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
      storageErrorTitle: 'ರೋಗಿ ದಾಖಲೆಗಳನ್ನು ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      backendUnavailableError:
        'ಸ್ಥಳೀಯ ಆರೋಗ್ಯಪಾಡ್ ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಲಭ್ಯವಿಲ್ಲ. FastAPI ಸೇವೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ ಮತ್ತೆ ಹುಡುಕಿ.',
      retrySearchCta: 'ಮತ್ತೆ ಹುಡುಕಿ',
      registeredOnLabel: 'ನೋಂದಣಿ ದಿನಾಂಕ',
      patientIdLabel: 'ರೋಗಿ ಐಡಿ',
      villageLabel: 'ಗ್ರಾಮ / ಸ್ಥಳ',
      mobileLabel: 'ಮೊಬೈಲ್',
      notProvided: 'ನೀಡಲಾಗಿಲ್ಲ',
    },
    patientDashboard: {
      noPatientTitle: 'ಇನ್ನೂ ಯಾವುದೇ ರೋಗಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ',
      noPatientBody:
        'ತಪಾಸಣೆಯ ಪ್ರಗತಿ ಮತ್ತು ವರದಿಗಳನ್ನು ನೋಡಲು ಮೊದಲು ಹೊಸ ರೋಗಿಯನ್ನು ನೋಂದಾಯಿಸಿ ಅಥವಾ ಹಳೆಯ ರೋಗಿಯನ್ನು ಹುಡುಕಿ.',
      goToRegistrationCta: 'ರೋಗಿ ನೋಂದಣಿಗೆ ಹೋಗಿ',
      welcomePrefix: 'ಸ್ವಾಗತ,',
      patientCardTitle: 'ಸಕ್ರಿಯ ರೋಗಿ ವಿವರ',
      patientIdLabel: 'ರೋಗಿ ಐಡಿ (UUID)',
      patientCodeLabel: 'ಕಿಯೋಸ್ಕ್ ಕಿರು ಕೋಡ್',
      preferredLanguageLabel: 'ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆ',
      registrationDateLabel: 'ನೋಂದಣಿ ದಿನಾಂಕ',
      villageLabel: 'ಗ್ರಾಮ / ಸ್ಥಳ',
      ageGenderLabel: 'ವಯಸ್ಸು ಮತ್ತು ಲಿಂಗ',
      consentStatusLabel: 'ಒಪ್ಪಿಗೆ ಸ್ಥಿತಿ',
      consentVerifiedValue: 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
      storageBadgeTitle: 'ಸ್ಥಳೀಯ SQLite ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ (FastAPI)',
      storageBadgeBody:
        'ಈ ಕೇಂದ್ರದಲ್ಲಿ FastAPI ಮತ್ತು SQLite ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲಾಗಿದೆ. Supabase ಕ್ಲೌಡ್ ಸಿಂಕ್ ಮೈಲಿಗಲ್ಲು 4 ಮತ್ತು 8 ರಲ್ಲಿ ಬರಲಿದೆ.',
      workflowTitle: 'ತಪಾಸಣಾ ಹಂತಗಳ ಪ್ರಗತಿ',
      workflowNoScreeningNote:
        'ನೋಂದಣಿ ಪೂರ್ಣಗೊಂಡಿದೆ. ಇನ್ನೂ ಯಾವುದೇ ದೈಹಿಕ ಅಳತೆ, ಲಕ್ಷಣ ವಿಶ್ಲೇಷಣೆ ಅಥವಾ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ನಡೆದಿಲ್ಲ.',
      statusCompleted: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      statusNotStarted: 'ಪ್ರಾರಂಭವಾಗಿಲ್ಲ',
      steps: [
        {
          id: 'registration',
          title: 'ರೋಗಿ ನೋಂದಣಿ ಮತ್ತು ಒಪ್ಪಿಗೆ',
          detail: 'ಮೂಲ ವಿವರಗಳು ಮತ್ತು ಸ್ಪಷ್ಟ ಒಪ್ಪಿಗೆ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
        },
        {
          id: 'symptoms',
          title: 'ಬಹುಭಾಷಾ ಲಕ್ಷಣಗಳ ಸಂಗ್ರಹಣೆ',
          detail: 'ಧ್ವನಿ/ಪಠ್ಯ ಸಂಗ್ರಹಣೆ ಮೈಲಿಗಲ್ಲು 6 ಮತ್ತು 7 ರಲ್ಲಿ ಬರಲಿದೆ.',
        },
        {
          id: 'vitals',
          title: 'ದೈಹಿಕ ಅಳತೆಗಳು (Vitals)',
          detail: 'ESP32 ಸೆನ್ಸರ್ ಮತ್ತು ಸಿಮ್ಯುಲೇಶನ್ ಮೈಲಿಗಲ್ಲು 5 ರಲ್ಲಿ ಬರಲಿದೆ.',
        },
        {
          id: 'assessment',
          title: 'ಪ್ರಾಥಮಿಕ ತಪಾಸಣಾ ಸಾರಾಂಶ',
          detail: 'AI ಮತ್ತು ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಮೈಲಿಗಲ್ಲು 6 ಮತ್ತು 8 ರಲ್ಲಿ ಬರಲಿವೆ.',
        },
        {
          id: 'report',
          title: 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ವರದಿ',
          detail: 'ಡೌನ್‌ಲೋಡ್ ವರದಿ ಮೈಲಿಗಲ್ಲು 9 ರಲ್ಲಿ ಬರಲಿದೆ.',
        },
      ],
      nextStepsTitle: 'ಮುಂದಿನ ಹಂತದ ನ್ಯಾವಿಗೇಷನ್',
      startSymptomsCta: 'ಲಕ್ಷಣಗಳ ಪರದೆಗೆ ಹೋಗಿ (ವಿನ್ಯಾಸ)',
      startVitalsCta: 'ದೈಹಿಕ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ',
      viewReportBlueprintCta: 'ವರದಿ ಪರದೆ ನೋಡಿ (ವಿನ್ಯಾಸ)',
      switchPatientCta: 'ಬೇರೆ ರೋಗಿಯನ್ನು ಬದಲಿಸಿ ಅಥವಾ ನೋಂದಾಯಿಸಿ',
      yearsSuffix: 'ವರ್ಷಗಳು',
    },
    adminDashboard: {
      title: 'ಕೇಂದ್ರದ ಸ್ಥಿತಿ, ಸಿಂಕ್ ಮತ್ತು ಸಿಬ್ಬಂದಿ ಪ್ರವೇಶ',
      subtitle:
        'ಸ್ಥಳೀಯ SQLite, FastAPI ಬ್ಯಾಕೆಂಡ್, Supabase ಕ್ಲೌಡ್ ಸ್ಥಿತಿ ಮತ್ತು ಬಾಕಿ ಇರುವ ಆಫ್‌ಲೈನ್ ಸಿಂಕ್ ಪರಿಶೀಲಿಸಿ.',
      noPatientLoginBanner:
        'ರೋಗಿಗಳಿಗೆ ತಪಾಸಣೆಗೆ ಯಾವುದೇ ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ. ಕೆಳಗಿನ ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್ ನಿರ್ವಹಣೆ ಮತ್ತು ಕ್ಲೌಡ್ ಸಿಂಕ್‌ಗೆ ಮಾತ್ರ.',
      refreshStatusCta: 'ಸ್ಥಿತಿ ನವೀಕರಿಸಿ',
      refreshingLabel: 'ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...',
      backendCardTitle: 'ಸ್ಥಳೀಯ FastAPI ಬ್ಯಾಕೆಂಡ್',
      localDbCardTitle: 'ಸ್ಥಳೀಯ SQLite ಡೇಟಾಬೇಸ್',
      cloudCardTitle: 'Supabase ಕ್ಲೌಡ್',
      syncQueueCardTitle: 'ಸಿಂಕ್ ಕ್ಯೂ',
      statusConnected: 'ಸಂಪರ್ಕಿತ',
      statusUnavailable: 'ಲಭ್ಯವಿಲ್ಲ',
      statusNotConfigured: 'ಸೆಟಪ್ ಆಗಿಲ್ಲ',
      pendingSyncLabel: 'ಬಾಕಿ ಇರುವ ಸಿಂಕ್',
      failedSyncLabel: 'ವಿಫಲ / ಮರುಪ್ರಯತ್ನ',
      syncedCountLabel: 'ಸಿಂಕ್ ಆಗಿದೆ',
      lastSyncLabel: 'ಕೊನೆಯ ಯಶಸ್ವಿ ಸಿಂಕ್',
      neverSyncedLabel: 'ಇನ್ನೂ ಸಿಂಕ್ ಆಗಿಲ್ಲ',
      staffAuthTitle: 'ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್ (ನಿರ್ವಾಹಕ / ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತ / ವೈದ್ಯರು)',
      staffAuthSubtitle:
        'ಕೇಂದ್ರದ ಅಂಕಿಅಂಶಗಳು ಮತ್ತು ಕ್ಲೌಡ್ ಸಿಂಕ್ ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ Supabase ಸಿಬ್ಬಂದಿ ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಆಗಿ.',
      emailLabel: 'ಸಿಬ್ಬಂದಿ ಇಮೇಲ್',
      passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್',
      showPasswordLabel: 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ',
      hidePasswordLabel: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ',
      signInCta: 'ಸಿಬ್ಬಂದಿಯಾಗಿ ಲಾಗಿನ್ ಆಗಿ',
      signingInLabel: 'ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...',
      signOutCta: 'ಲಾಗ್ ಔಟ್',
      signedInAsLabel: 'ಲಾಗಿನ್ ಆಗಿರುವವರು',
      facilityLabel: 'ಕೇಂದ್ರದ ವ್ಯಾಪ್ತಿ',
      globalScopeLabel: 'ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು (ಜಾಗತಿಕ ನಿರ್ವಾಹಕ)',
      roles: {
        admin: 'ನಿರ್ವಾಹಕ',
        healthcare_worker: 'ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತ',
        doctor: 'ವೈದ್ಯರು',
      },
      syncNowCta: 'ಬಾಕಿ ದಾಖಲೆಗಳನ್ನು ಈಗ ಸಿಂಕ್ ಮಾಡಿ',
      syncingNowLabel: 'ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...',
      doctorSyncNotice:
        'ವೈದ್ಯರು ಇಲ್ಲಿ ವಿವರಗಳನ್ನು ನೋಡಬಹುದು. ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರು ಅಥವಾ ನಿರ್ವಾಹಕರು ಮಾತ್ರ ಕ್ಲೌಡ್ ಸಿಂಕ್ ನಡೆಸಬಹುದು.',
      totalPatientsLabel: 'ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಸ್ಥಳೀಯ ರೋಗಿಗಳು',
      auditLogsTitle: 'ಇತ್ತೀಚಿನ ಆಡಿಟ್ ದಾಖಲೆಗಳು',
      auditActionCol: 'ಕ್ರಿಯೆ',
      auditRoleCol: 'ಪಾತ್ರ',
      auditResourceCol: 'ಸಂಪನ್ಮೂಲ',
      auditTimeCol: 'ಸಮಯ (UTC)',
      noAuditLogsLabel: 'ಇನ್ನೂ ಯಾವುದೇ ಆಡಿಟ್ ದಾಖಲೆಗಳಿಲ್ಲ.',
      sessionExpiredError: 'ನಿಮ್ಮ ಸಿಬ್ಬಂದಿ ಸೆಷನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಆಗಿ.',
      invalidCredentialsError: 'ತಪ್ಪಾದ ಸಿಬ್ಬಂದಿ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.',
      cloudAuthUnavailableError:
        'ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್‌ಗಾಗಿ ಬ್ಯಾಕೆಂಡ್‌ನಲ್ಲಿ Supabase ಕ್ಲೌಡ್ ವಿವರಗಳನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿರಬೇಕು.',
      validationCredentialsError: 'ಸರಿಯಾದ ಇಮೇಲ್ ಮತ್ತು ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.',
    },
    vitalMonitoring: {
      title: 'ದೈಹಿಕ ಅಳತೆಗಳ ಮೇಲ್ವಿಚಾರಣೆ (Vitals)',
      subtitle: 'ಸಾಫ್ಟ್‌ವೇರ್ ಸಿಮ್ಯುಲೇಶನ್ ಎಂಜಿನ್ ಬಳಸಿ ಹೃದಯ ಬಡಿತ, SpO2 ಮತ್ತು ತಾಪಮಾನ ಪರೀಕ್ಷಿಸಿ.',
      noPatientTitle: 'ಮೊದಲು ರೋಗಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನೋಂದಾಯಿಸಿ',
      noPatientBody:
        'ದೈಹಿಕ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ರೋಗಿ ನೋಂದಣಿ ಅಥವಾ ಹುಡುಕಾಟ ಪೂರ್ಣಗೊಳಿಸಿ.',
      goToRegistrationCta: 'ರೋಗಿ ನೋಂದಣಿಗೆ ಹೋಗಿ',
      activePatientLabel: 'ಸಕ್ರಿಯ ರೋಗಿ',
      simulationBannerTitle: 'ಸಿಮ್ಯುಲೇಶನ್ ಮೋಡ್ — ನೈಜ ರೋಗಿಯ ಅಳತೆಗಳಲ್ಲ',
      simulationBannerBody:
        'ಈ ಪರದೆಯಲ್ಲಿ ತೋರಿಸುವ ಅಂಕಿಅಂಶಗಳು ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಪರೀಕ್ಷೆಗಾಗಿ ಸಾಫ್ಟ್‌ವೇರ್ ಸಿಮ್ಯುಲೇಟರ್‌ನಿಂದ ಬಂದಿವೆ. ವೈದ್ಯಕೀಯ ನಿರ್ಧಾರಗಳಿಗೆ ಇವುಗಳನ್ನು ಬಳಸಬೇಡಿ.',
      deviceStatusTitle: 'ಸೆನ್ಸರ್ ಮತ್ತು ಸಾಧನದ ಸ್ಥಿತಿ',
      providerLabel: 'ಪ್ರೊವೈಡರ್',
      providerSimulated: 'ಸಾಫ್ಟ್‌ವೇರ್ ಸಿಮ್ಯುಲೇಟರ್',
      providerEsp32: 'ESP32 USB ಸೀರಿಯಲ್',
      deviceIdLabel: 'ಸಾಧನದ ಐಡಿ',
      connectionLabel: 'ಸಂಪರ್ಕ',
      connectionStates: {
        connected: 'ಸಂಪರ್ಕಿತ',
        disconnected: 'ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ',
        paused: 'ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ',
      },
      sensorsHeading: 'ಸೆನ್ಸರ್ ಘಟಕಗಳು',
      sensorNames: {
        max30102: 'MAX30102 (ಹೃದಯ ಬಡಿತ ಮತ್ತು SpO2)',
        ds18b20: 'DS18B20 (ದೇಹದ ತಾಪಮಾನ)',
        blood_pressure: 'ರಕ್ತದೊತ್ತಡ ಮಾನಿಟರ್ (BP)',
        emergency_button: 'ತುರ್ತು ಪುಶ್ ಬಟನ್',
      },
      sensorStates: {
        available: 'ಲಭ್ಯವಿದೆ',
        unavailable: 'ಲಭ್ಯವಿಲ್ಲ',
        poor_signal: 'ದುರ್ಬಲ ಸಿಗ್ನಲ್',
        not_integrated: 'ಸಂಪರ್ಕಿಸಿಲ್ಲ',
      },
      controlsTitle: 'ಪರೀಕ್ಷಾ ನಿಯಂತ್ರಣಗಳು',
      scenarioLabel: 'ಸಿಮ್ಯುಲೇಶನ್ ಸನ್ನಿವೇಶ',
      scenarios: {
        normal: 'ಸಾಮಾನ್ಯ ಮಾದರಿ ಅಳತೆಗಳು',
        poor_signal: 'ದುರ್ಬಲ ಸೆನ್ಸರ್ ಸಿಗ್ನಲ್',
        sensor_unavailable: 'ಸೆನ್ಸರ್ ಲಭ್ಯವಿಲ್ಲ',
        disconnected: 'ಸಾಧನ ಸಂಪರ್ಕ ಕಡಿತ',
      },
      startMonitoringCta: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ',
      stopMonitoringCta: 'ಪರೀಕ್ಷೆ ನಿಲ್ಲಿಸಿ',
      startingLabel: 'ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ...',
      stoppingLabel: 'ನಿಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
      streamStatusLabel: 'ಡೇಟಾ ಸ್ಟ್ರೀಮ್',
      streamLive: 'ಲೈವ್ WebSocket ಸ್ಟ್ರೀಮ್ ಸಕ್ರಿಯವಾಗಿದೆ',
      streamFallback: 'WebSocket ಸಂಪರ್ಕ ಕಡಿತ — REST ಫಾಲ್‌ಬ್ಯಾಕ್ ಬಳಸಲಾಗುತ್ತಿದೆ',
      streamIdle: 'ಪರೀಕ್ಷೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
      signalQualityLabel: 'ಸಿಗ್ನಲ್ ಗುಣಮಟ್ಟ',
      signalStates: {
        good: 'ಉತ್ತಮ',
        fair: 'ಸಾಧಾರಣ',
        poor: 'ದುರ್ಬಲ',
        unavailable: 'ಲಭ್ಯವಿಲ್ಲ',
      },
      lastMeasuredLabel: 'ಕೊನೆಯ ಅಳತೆ',
      noMeasurementYet: 'ಈ ಸೆಷನ್‌ನಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಅಳತೆ ದಾಖಲಾಗಿಲ್ಲ.',
      cards: {
        heartRateTitle: 'ಹೃದಯ ಬಡಿತ',
        heartRateHint: 'ನಾಡಿ ದರ (MAX30102 ಸಿಮ್ಯುಲೇಟರ್)',
        spo2Title: 'ರಕ್ತದ ಆಮ್ಲಜನಕ (SpO2)',
        spo2Hint: 'ಆಮ್ಲಜನಕದ ಮಟ್ಟ (MAX30102 ಸಿಮ್ಯುಲೇಟರ್)',
        temperatureTitle: 'ದೇಹದ ತಾಪಮಾನ',
        temperatureHint: 'ದೇಹದ ಉಷ್ಣತೆ (DS18B20 ಸಿಮ್ಯುಲೇಟರ್)',
        bpTitle: 'ರಕ್ತದೊತ್ತಡ (BP)',
        bpUnavailableText: 'ಲಭ್ಯವಿಲ್ಲ',
        bpHint: 'ಬಿಪಿ ಹಾರ್ಡ್‌ವೇರ್ ಇನ್ನೂ ಸಂಪರ್ಕಿಸಿಲ್ಲ. ನಕಲಿ ಬಿಪಿ ಸಂಖ್ಯೆಗಳನ್ನು ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.',
      },
      metricStatuses: {
        valid: 'ಮಾನ್ಯ',
        unavailable: 'ಲಭ್ಯವಿಲ್ಲ',
        poor_signal: 'ದುರ್ಬಲ ಸಿಗ್ನಲ್',
        error: 'ದೋಷ',
        not_available: 'ಲಭ್ಯವಿಲ್ಲ',
      },
      simulatedBadge: 'ಸಿಮ್ಯುಲೇಟೆಡ್',
      historyTitle: 'ಇತ್ತೀಚಿನ ಅಳತೆಗಳು',
      historyEmpty: 'SQLite ನಲ್ಲಿ ಅಳತೆಗಳನ್ನು ಉಳಿಸಲು ಸಿಮ್ಯುಲೇಟೆಡ್ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ.',
      historyCols: {
        time: 'ಸಮಯ',
        heartRate: 'ಹೃದಯ ಬಡಿತ',
        spo2: 'SpO2',
        temperature: 'ತಾಪಮಾನ',
        bloodPressure: 'ರಕ್ತದೊತ್ತಡ',
        quality: 'ಗುಣಮಟ್ಟ',
        source: 'ಮೂಲ',
      },
      emergencySectionTitle: 'ತುರ್ತು ಪುಶ್ ಬಟನ್ (ಸಿಮ್ಯುಲೇಟೆಡ್)',
      emergencySectionDesc:
        'ಈ ಕೇಂದ್ರದಲ್ಲಿ ತುರ್ತು ಬಟನ್ ಘಟನೆಯನ್ನು ಪರೀಕ್ಷಿಸಿ. ಇದು ಸ್ಥಳೀಯ SQLite ನಲ್ಲಿ ಮಾತ್ರ ದಾಖಲಾಗುತ್ತದೆ.',
      emergencyTriggerCta: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ತುರ್ತು ಎಚ್ಚರಿಕೆ ನೀಡಿ',
      emergencyTriggeringLabel: 'ದಾಖಲಿಸಲಾಗುತ್ತಿದೆ...',
      emergencyRecordedTitle: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ತುರ್ತು ಘಟನೆ ದಾಖಲಾಗಿದೆ',
      emergencyNoticeNoExternalDispatch:
        'ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಲಾಗಿಲ್ಲ. ಇದು ಕೇವಲ ಸ್ಥಳೀಯ ಸಾಫ್ಟ್‌ವೇರ್ ಸಿಮ್ಯುಲೇಶನ್ ಘಟನೆಯಾಗಿದೆ.',
      emergencyTimestampLabel: 'ಸಮಯ',
      emergencyAcknowledgeLocalCta: 'ಸೂಚನೆ ದೃಢೀಕರಿಸಿ',
      emergencyLocalAckDone: 'ಪರದೆಯ ಮೇಲೆ ಎಚ್ಚರಿಕೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ.',
      backendUnavailableError:
        'ಸ್ಥಳೀಯ FastAPI ಸರ್ವರ್ ಸಂಪರ್ಕದಲ್ಲಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಪ್ರಾರಂಭಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      loadHistoryError: 'ಅಳತೆಗಳ ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    },
    symptomAssessment: {
      noPatientTitle: 'ಮೊದಲು ರೋಗಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನೋಂದಾಯಿಸಿ',
      noPatientBody:
        'ಲಕ್ಷಣಗಳ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ರೋಗಿ ನೋಂದಣಿ ಅಥವಾ ಹುಡುಕಾಟ ಪೂರ್ಣಗೊಳಿಸಿ.',
      goToRegistrationCta: 'ರೋಗಿ ನೋಂದಣಿಗೆ ಹೋಗಿ',
      activePatientLabel: 'ಸಕ್ರಿಯ ರೋಗಿ',
      progressLabel: 'ತಪಾಸಣಾ ಹಂತ',
      stepOfLabel: 'ಹಂತ',
      backCta: 'ಹಿಂದೆ',
      continueCta: 'ಮುಂದುವರಿಸಿ',
      editCta: 'ಬದಲಾಯಿಸಿ',
      submitCta: 'ತಪಾಸಣೆ ಸಲ್ಲಿಸಿ',
      submittingLabel: 'ಪ್ರಾಥಮಿಕ ಸಾರಾಂಶ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
      startNewCta: 'ಹೊಸ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      goToVitalsCta: 'ದೈಹಿಕ ಅಳತೆಗಳಿಗೆ ಹೋಗಿ',
      offlineBannerTitle: 'ಆಫ್‌ಲೈನ್ ತಪಾಸಣಾ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ',
      offlineBannerBody:
        'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿದ್ದರೂ, ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಸ್ಥಳೀಯ ಸುರಕ್ಷತಾ ನಿಯಮಗಳಿಂದ ಪರಿಶೀಲಿಸಿ SQLite ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.',
      preliminaryDisclaimer:
        'ಇದು ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ತಪಾಸಣೆಯ ಸಾರಾಂಶವಾಗಿದೆ, ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ವೈದ್ಯಕೀಯ ಸಲಹೆಗಾಗಿ ದಯವಿಟ್ಟು ಅರ್ಹ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      demonstrationNotice:
        'ಸಾಫ್ಟ್‌ವೇರ್ ಪ್ರದರ್ಶನ ನಿಯಮಗಳು (NOT_CLINICALLY_VALIDATED). ನೈಜ ಬಳಕೆಗೆ ಮೊದಲು ವೈದ್ಯಕೀಯ ಅನುಮೋದನೆ ಅಗತ್ಯವಿದೆ.',
      voiceReadyNote:
        'ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಧ್ವನಿ ಸಹಾಯವು ಮೈಲಿಗಲ್ಲು 7 ರಲ್ಲಿ ಲಭ್ಯವಾಗಲಿದೆ; ಈಗ ಆಯ್ಕೆಗಳನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
      steps: {
        introTitle: 'ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಎಂದು ತಿಳಿಯೋಣ.',
        introBody:
          'ನಿಮ್ಮ ಆರೋಗ್ಯದ ತೊಂದರೆ, ಅವಧಿ ಮತ್ತು ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳ ಬಗ್ಗೆ ಕೆಲವು ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ಯಾವುದೇ ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ.',
        introStartCta: 'ಪ್ರಶ್ನೆಗಳನ್ನು ಪ್ರಾರಂಭಿಸಿ',
        symptomsTitle: 'ಇಂದು ನಿಮಗೆ ಯಾವ ತೊಂದರೆ ಇದೆ?',
        symptomsHint: 'ನಿಮ್ಮ ಅನುಭವಕ್ಕೆ ಹೊಂದುವ ಒಂದು ಅಥವಾ ಹೆಚ್ಚಿನ ಆಯ್ಕೆಗಳನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
        symptomsCoverageNote:
          'ಗಮನಿಸಿ: ಈ ಪಟ್ಟಿ ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆಗೆ ಮಾತ್ರ; ಇದು ಎಲ್ಲಾ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಒಳಗೊಳ್ಳುವುದಿಲ್ಲ.',
        freeTextLabel: 'ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ ಹೆಚ್ಚುವರಿ ವಿವರ (ಐಚ್ಛಿಕ)',
        freeTextHint: 'ಬೇಕಿದ್ದರೆ ನಿಮ್ಮ ಸಮಸ್ಯೆಯ ಕುರಿತು ಸರಳವಾಗಿ ಬರೆಯಿರಿ.',
        durationTitle: 'ಈ ತೊಂದರೆ ಎಷ್ಟು ದಿನಗಳಿಂದ ಇದೆ?',
        durationHint: 'ಹತ್ತಿರದ ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        severityTitle: 'ತೊಂದರೆ ಎಷ್ಟು ತೀವ್ರವಾಗಿದೆ?',
        severityHint: 'ನಿಮಗೆ ಅನಿಸುತ್ತಿರುವ ತೀವ್ರತೆಯನ್ನು ಆರಿಸಿ.',
        severitySafetyNote:
          'ಕೇವಲ ತೀವ್ರತೆಯ ಮಟ್ಟದಿಂದ ಸುರಕ್ಷತೆ ನಿರ್ಧರಿಸಲಾಗುವುದಿಲ್ಲ; ಇತರ ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳನ್ನೂ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
        progressionTitle: 'ಸಮಸ್ಯೆ ಹೇಗೆ ಬದಲಾಗುತ್ತಿದೆ?',
        progressionHint: 'ಲಕ್ಷಣಗಳು ಸುಧಾರಿಸುತ್ತಿವೆಯೇ ಅಥವಾ ಹೆಚ್ಚಾಗುತ್ತಿವೆಯೇ ಎಂದು ತಿಳಿಸಿ.',
        additionalTitle: 'ದಯವಿಟ್ಟು ಈ ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.',
        additionalHint:
          '"ಇಲ್ಲ" ಎಂದು ಉತ್ತರಿಸುವುದರಿಂದ ಯಾವುದೇ ಅಪಾಯವಿಲ್ಲ ಎಂದು ಅರ್ಥವಲ್ಲ.',
        additionalNonAssumptionNote:
          'ಖಚಿತವಿಲ್ಲದಿದ್ದರೆ "ಖಚಿತವಿಲ್ಲ" ಎಂದು ಆಯ್ಕೆಮಾಡಿ.',
        reviewTitle: 'ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
        reviewHint: 'ಸಲ್ಲಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಆಯ್ಕೆಗಳನ್ನು ನೋಡಿ. ಬೇಕಾದರೆ ಹಿಂದಕ್ಕೆ ಹೋಗಿ ಬದಲಾಯಿಸಿ.',
        resultTitle: 'ಪ್ರಾಥಮಿಕ ತಪಾಸಣಾ ಸಾರಾಂಶ',
        resultSubtitle: 'ರೋಗಿ ಮತ್ತು ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರಿಗಾಗಿ ರಚನಾತ್ಮಕ ಸಾರಾಂಶ.',
      },
      categories: {
        fever: 'ಜ್ವರ ಅಥವಾ ಬಿಸಿ ಅನುಭವ',
        cough: 'ಕೆಮ್ಮು',
        difficulty_breathing: 'ಉಸಿರಾಟದ ತೊಂದರೆ',
        headache: 'ತಲೆನೋವು',
        chest_discomfort: 'ಎದೆ ನೋವು ಅಥವಾ ಅಸ್ವಸ್ಥತೆ',
        stomach_pain: 'ಹೊಟ್ಟೆ ನೋವು',
        vomiting: 'ವಾಂತಿ',
        dizziness: 'ತಲೆತಿರುಗುವಿಕೆ',
        weakness: 'ಬಲಹೀನತೆ ಅಥವಾ ಸುಸ್ತು',
        body_pain: 'ಮೈಕೈ ನೋವು',
        other: 'ಇತರೆ',
      },
      durations: {
        today: 'ಇಂದೇ ಪ್ರಾರಂಭವಾಗಿದೆ',
        '1_2_days': '1–2 ದಿನಗಳು',
        '3_7_days': '3–7 ದಿನಗಳು',
        more_than_week: 'ಒಂದು ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು',
        more_than_month: 'ಒಂದು ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು',
        not_sure: 'ಖಚಿತವಿಲ್ಲ',
      },
      severities: {
        mild: 'ಸೌಮ್ಯ (ಕಡಿಮೆ)',
        moderate: 'ಮಧ್ಯಮ',
        severe: 'ತೀವ್ರ',
        very_severe: 'ಅತಿ ತೀವ್ರ',
        not_sure: 'ಖಚಿತವಿಲ್ಲ',
      },
      progressions: {
        getting_better: 'ಸುಧಾರಿಸುತ್ತಿದೆ',
        staying_same: 'ಹಾಗೇ ಇದೆ',
        getting_worse: 'ಹೆಚ್ಚಾಗುತ್ತಿದೆ',
        comes_and_goes: 'ಬಂದು ಹೋಗುತ್ತದೆ',
        not_sure: 'ಖಚಿತವಿಲ್ಲ',
      },
      followUps: {
        has_difficulty_breathing: 'ಉಸಿರಾಟದ ತೊಂದರೆ ಇದೆಯೇ?',
        has_chest_discomfort: 'ಎದೆಯಲ್ಲಿ ನೋವು ಅಥವಾ ಅಸ್ವಸ್ಥತೆ ಇದೆಯೇ?',
        lost_consciousness: 'ಮೂರ್ಛೆ ಹೋಗಿದ್ದೀರಾ ಅಥವಾ ಪ್ರಜ್ಞೆ ತಪ್ಪಿದೆಯೇ?',
        repeated_vomiting: 'ಪದೇ ಪದೇ ವಾಂತಿ ಆಗುತ್ತಿದೆಯೇ?',
        severe_weakness: 'ತೀವ್ರವಾದ ಸುಸ್ತು ಅಥವಾ ಬಲಹೀನತೆ ಇದೆಯೇ?',
      },
      followUpAnswers: {
        yes: 'ಹೌದು',
        no: 'ಇಲ್ಲ',
        not_sure: 'ಖಚಿತವಿಲ್ಲ',
      },
      validation: {
        selectSymptomRequired: 'ಮುಂದುವರಿಸಲು ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಲಕ್ಷಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        selectDurationRequired: 'ದಯವಿಟ್ಟು ತೊಂದರೆಯ ಅವಧಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        selectSeverityRequired: 'ದಯವಿಟ್ಟು ತೀವ್ರತೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
        selectProgressionRequired: 'ದಯವಿಟ್ಟು ಬದಲಾವಣೆಯ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ.',
        backendUnavailable: 'ಸ್ಥಳೀಯ ಸರ್ವರ್‌ಗೆ ತಪಾಸಣೆ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      },
      riskLabels: {
        emergency_attention: 'ತಕ್ಷಣದ ತುರ್ತು ಗಮನ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ',
        urgent_medical_review: 'ಶೀಘ್ರ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
        routine_medical_review: 'ಸಾಮಾನ್ಯ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆ ಶಿಫಾರಸು',
        insufficient_information: 'ಅಪೂರ್ಣ ಮಾಹಿತಿ — ನೇರ ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      },
      emergencyWarningTitle: 'ತಕ್ಷಣದ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ',
      emergencyWarningBody:
        'ದಯವಿಟ್ಟು ತಕ್ಷಣ ಅರ್ಹ ವೈದ್ಯರು ಅಥವಾ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಯ ಸಹಾಯ ಪಡೆಯಿರಿ. ಗಮನಿಸಿ: ಈ ಕಿಯೋಸ್ಕ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಿಲ್ಲ.',
      aiStatusTitle: 'ಪಠ್ಯ ವಿಶ್ಲೇಷಣೆಯ ಸ್ಥಿತಿ',
      aiStatuses: {
        not_requested: 'ಸ್ಥಳೀಯ ನಿಯಮಗಳಿಂದ ತಪಾಸಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ.',
        offline_skipped: 'ಆಫ್‌ಲೈನ್ ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಪೂರ್ಣಗೊಂಡಿದೆ (Gemini ಬಳಸಲಾಗಿಲ್ಲ).',
        api_key_missing: 'ಸ್ಥಳೀಯ ಸುರಕ್ಷತಾ ನಿಯಮಗಳೊಂದಿಗೆ ಪೂರ್ಣಗೊಂಡಿದೆ (Gemini API ಕೀ ಇಲ್ಲ).',
        completed: 'Gemini ಪಠ್ಯ ಸಾರಾಂಶ ಸಹಾಯ ಮಾಡಿದೆ; ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಅಂತಿಮ ಮಟ್ಟವನ್ನು ನಿರ್ಧರಿಸಿವೆ.',
        timeout: 'Gemini ಸಮಯ ಮೀರಿದೆ; ಸ್ಥಳೀಯ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಪೂರ್ಣಗೊಳಿಸಿವೆ.',
        unavailable: 'Gemini ಲಭ್ಯವಿಲ್ಲ; ಸ್ಥಳೀಯ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಪೂರ್ಣಗೊಳಿಸಿವೆ.',
        rate_limited: 'Gemini ಮಿತಿ ತಲುಪಿದೆ; ಸ್ಥಳೀಯ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಪೂರ್ಣಗೊಳಿಸಿವೆ.',
        auth_failed: 'Gemini ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ; ಸ್ಥಳೀಯ ನಿಯಮಗಳು ಪೂರ್ಣಗೊಳಿಸಿವೆ.',
        invalid_output: 'Gemini ಉತ್ತರ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ; ಸ್ಥಳೀಯ ನಿಯಮಗಳು ಪೂರ್ಣಗೊಳಿಸಿವೆ.',
      },
      aiSummaryHeading: 'AI ಸಂಗ್ರಹಿಸಿದ ವಿವರ ಸಾರಾಂಶ (ರೋಗನಿರ್ಣಯವಲ್ಲ)',
      aiMissingInfoHeading: 'ವೈದ್ಯರಿಗೆ ಗುರುತಿಸಲಾದ ಅಸ್ಪಷ್ಟ ಅಂಶಗಳು',
      resultSections: {
        reportedSymptoms: 'ವರದಿಯಾದ ಲಕ್ಷಣಗಳು',
        freeTextNote: 'ರೋಗಿಯ ವಿವರಣೆ',
        duration: 'ಅವಧಿ',
        severity: 'ತೀವ್ರತೆ',
        progression: 'ಬದಲಾವಣೆ',
        followUpSigns: 'ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆಯ ಪರಿಶೀಲನೆ',
        vitalsContext: 'ದೈಹಿಕ ಅಳತೆಗಳ ಸಂದರ್ಭ',
        vitalsUnavailable: 'Vital measurements are not available. (ದೈಹಿಕ ಅಳತೆಗಳು ಲಭ್ಯವಿಲ್ಲ.)',
        vitalsSimulatedWarning: 'Demonstration data — not real patient measurements. (ಪ್ರದರ್ಶನ ಡೇಟಾ — ನೈಜ ಅಳತೆಗಳಲ್ಲ.)',
        vitalsTimestamp: 'ಅಳತೆಯ ಸಮಯ',
        vitalsSource: 'ಮೂಲ',
        recommendedNextStep: 'ಮುಂದಿನ ಶಿಫಾರಸು ಕ್ರಮ',
        triggeredRules: 'ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಮತ್ತು ನಿಯಂತ್ರಣ',
        limitations: 'ಪ್ರಮುಖ ಮಿತಿಗಳು',
        assessedAt: 'ತಪಾಸಣೆಯ ಸಮಯ',
        modeOffline: 'ಆಫ್‌ಲೈನ್ ಪೂರ್ಣಗೊಂಡಿದೆ (SQLite)',
        modeOnline: 'ಕೇಂದ್ರ ಸಂಪರ್ಕದ ಮೋಡ್',
        geminiUsedYes: 'Gemini ಬಳಸಲಾಗಿದೆ: ಹೌದು (ಪಠ್ಯ ಸಂಗ್ರಹಣೆ ಮಾತ್ರ)',
        geminiUsedNo: 'Gemini ಬಳಸಲಾಗಿದೆ: ಇಲ್ಲ',
        reviewStatusLabel: 'ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರ ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ',
      },
      reviewStatuses: {
        pending_review: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
        reviewed: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
        referred: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ',
        follow_up_required: 'ಮುಂದಿನ ಅನುಸರಣೆ ಅಗತ್ಯ',
      },
      staffReview: {
        sectionTitle: 'ಪ್ರಾಥಮಿಕ ಲಕ್ಷಣ ತಪಾಸಣೆಗಳು (ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆ)',
        sectionSubtitle: 'ಸೌಲಭ್ಯ-ಆಧಾರಿತ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ. ಲಾಗಿನ್ ಆದ ಸಿಬ್ಬಂದಿಗೆ ಮಾತ್ರ.',
        emptyList: 'ಈ ಕೇಂದ್ರಕ್ಕೆ ಇನ್ನೂ ಯಾವುದೇ ಲಕ್ಷಣ ತಪಾಸಣೆ ದಾಖಲಾಗಿಲ್ಲ.',
        refreshCta: 'ತಪಾಸಣೆಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
        noteLabel: 'ವೃತ್ತಿಪರ ಟಿಪ್ಪಣಿ',
        statusLabel: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ',
        saveReviewCta: 'ಪರಿಶೀಲನೆ ಉಳಿಸಿ',
        savingReviewLabel: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
        savedNotice: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ ಮತ್ತು ಟಿಪ್ಪಣಿ ಉಳಿಸಲಾಗಿದೆ.',
        ruleIdsLabel: 'ನಿಯಮ ಐಡಿಗಳು',
        reviewedByLabel: 'ಪರಿಶೀಲಿಸಿದ ಸಿಬ್ಬಂದಿ ಐಡಿ',
      },
    },
    voiceAssistant: {
      panelTitle: 'ಬಹುಭಾಷಾ ಧ್ವನಿ ಸಹಾಯಕ',
      panelSubtitle:
        'ಸೂಚನೆಗಳನ್ನು ಆಲಿಸಿ ಅಥವಾ ಮಾತಿನಲ್ಲಿ ಉತ್ತರಿಸಿ, ನಂತರ ದೃಢೀಕರಿಸಿ. ಕೈಯಾರೆ ಆಯ್ಕೆ ಮಾಡುವ ಸೌಲಭ್ಯ ಯಾವಾಗಲೂ ಲಭ್ಯವಿದೆ.',
      localeBadgePrefix: 'ಧ್ವನಿ ಭಾಷೆ',
      languageSelectorLabel: 'ಧ್ವನಿ ಭಾಷೆ ಆಯ್ಕೆ',
      languageReadyLabel: 'ಬ್ರೌಸರ್ ಧ್ವನಿ ಲಭ್ಯವಿದೆ',
      languageNoVoiceLabel: 'ಈ ಭಾಷೆಗೆ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ; ಪರದೆಯ ಮೇಲಿನ ಪಠ್ಯವನ್ನು ಓದಿ',
      safetyRuleNotice:
        'ನೀವು ದೃಢೀಕರಿಸಿದ ಉತ್ತರಗಳು ಮಾತ್ರ ಕೆಳಗೆ ದಾಖಲಾಗುತ್ತವೆ. ಪ್ರಾಥಮಿಕ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು ಬದಲಾಗುವುದಿಲ್ಲ.',
      consentTitle: 'ಧ್ವನಿ ಮತ್ತು ಮೈಕ್ರೋಫೋನ್ ಗೌಪ್ಯತಾ ಒಪ್ಪಿಗೆ',
      consentBody:
        'ಆನ್‌ಲೈನ್ ಇದ್ದಾಗ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯು ಆಡಿಯೊವನ್ನು ಬ್ರೌಸರ್ ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು. ಆರೋಗ್ಯಪಾಡ್ ಆಡಿಯೊವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಮತ್ತು ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಅಥವಾ ರೋಗಿ ಕೋಡ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
      consentAllowCta: 'ಧ್ವನಿ ಸಹಾಯಕಕ್ಕೆ ಅನುಮತಿಸಿ',
      consentDeclineCta: 'ನಿರಾಕರಿಸಿ — ಕೈಯಾರೆ ಉತ್ತರಿಸಿ',
      consentGrantedStatus: 'ಈ ಸೆಷನ್‌ಗೆ ಧ್ವನಿ ಅನುಮತಿ ನೀಡಲಾಗಿದೆ.',
      consentDeclinedStatus: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕೆಳಗಿನ ಬಟನ್‌ಗಳ ಮೂಲಕ ಉತ್ತರಿಸಿ.',
      listenInstructionCta: 'ಪ್ರಶ್ನೆಯನ್ನು ಆಲಿಸಿ',
      repeatInstructionCta: 'ಮತ್ತೆ ಕೇಳಿ',
      stopSpeakingCta: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
      startListeningCta: 'ಮಾತಿನಲ್ಲಿ ಉತ್ತರಿಸಿ',
      stopListeningCta: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      cancelListeningCta: 'ರದ್ದುಮಾಡಿ',
      switchManualCta: 'ಕೈಯಾರೆ ಆಯ್ಕೆಗೆ ಬದಲಿಸಿ',
      listeningLabel: 'ಆಲಿಸಲಾಗುತ್ತಿದೆ — ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ...',
      speakingLabel: 'ಸೂಚನೆಗಳನ್ನು ಓದಲಾಗುತ್ತಿದೆ...',
      idleLabel: 'ಧ್ವನಿ ಸಹಾಯಕ ಸಿದ್ಧವಾಗಿದೆ (ಐಚ್ಛಿಕ).',
      micPermissionLabel: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ',
      permissionStates: {
        granted: 'ಅನುಮತಿಸಲಾಗಿದೆ',
        denied: 'ನಿರಾಕರಿಸಲಾಗಿದೆ',
        prompt: 'ಬ್ರೌಸರ್ ಅನುಮತಿ ಕೇಳಲಿದೆ',
        unknown: 'ಬ್ರೌಸರ್ ನಿಯಂತ್ರಿತ',
      },
      recognizedHeading: 'ಗುರುತಿಸಿದ ಮಾತು (ದೃಢೀಕರಣ ಬಾಕಿ ಇದೆ)',
      editTextLabel: 'ದೃಢೀಕರಿಸುವ ಮೊದಲು ಪಠ್ಯವನ್ನು ಸರಿಪಡಿಸಿ',
      suggestedMappingLabel: 'ಗುರುತಿಸಿದ ಮಾತಿನ ಆಧಾರದ ಆಯ್ಕೆ',
      readBackPrefix: 'ನೀವು ಹೇಳಿದ್ದು:',
      readBackSuffix: 'ಸರಿಯಾಗಿದ್ದರೆ ದೃಢೀಕರಿಸಿ ಒತ್ತಿ, ಅಥವಾ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      ambiguousWarning:
        'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಒಂದೇ ಆಯ್ಕೆಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸರಿಪಡಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      confirmCta: 'ದೃಢೀಕರಿಸಿ (Confirm)',
      tryAgainCta: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      editTextCta: 'ಪಠ್ಯ ತಿದ್ದಿ',
      confirmedNotice: 'ದೃಢೀಕರಿಸಿದ ಉತ್ತರವನ್ನು ಅನ್ವಯಿಸಲಾಗಿದೆ.',
      followUpTargetLabel: 'ಧ್ವನಿ ಉತ್ತರ ಅನ್ವಯಿಸುವ ಪ್ರಶ್ನೆ',
      errors: {
        UNSUPPORTED_BROWSER: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ಕೆಳಗೆ ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
        PERMISSION_DENIED: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕೈಯಾರೆ ಆಯ್ಕೆ ಬಳಸಿ ಮುಂದುವರಿಯಿರಿ.',
        NO_MICROPHONE: 'ಮೈಕ್ರೋಫೋನ್ ಪತ್ತೆಯಾಗಿಲ್ಲ. ಕೆಳಗಿನ ಸ್ಪರ್ಶ ಆಯ್ಕೆಗಳನ್ನು ಬಳಸಿ.',
        LANGUAGE_UNSUPPORTED: 'ಈ ಭಾಷೆಗೆ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿಸಿಲ್ಲ. ಕೈಯಾರೆ ಉತ್ತರಿಸಿ.',
        NETWORK_ERROR: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯಲ್ಲಿ ನೆಟ್‌ವರ್ಕ್ ದೋಷ ಉಂಟಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೈಯಾರೆ ಆಯ್ಕೆ ಮಾಡಿ.',
        OFFLINE_STT_UNAVAILABLE: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್‌ನಲ್ಲಿ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ಕೆಳಗೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        TIMEOUT: 'ಸಮಯ ಮೀರಿದೆ. ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಕೈಯಾರೆ ಆಯ್ಕೆ ಮಾಡಿ.',
        EMPTY_RESULT: 'ಯಾವುದೇ ಸ್ಪಷ್ಟ ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
        USER_CANCELLED: 'ಕೇಳುವುದನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.',
        TTS_UNAVAILABLE: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ಪರದೆಯ ಮೇಲಿನ ಸೂಚನೆಗಳನ್ನು ಓದಿ.',
        TTS_VOICE_UNAVAILABLE: 'ಆಯ್ದ ಭಾಷೆಗೆ ಧ್ವನಿ ಪ್ಯಾಕ್ ಲಭ್ಯವಿಲ್ಲ. ಬೇರೆ ಭಾಷೆಯನ್ನು ಬದಲಿಯಾಗಿ ಬಳಸಲಾಗಿಲ್ಲ.',
        AUTOPLAY_BLOCKED: 'ಬ್ರೌಸರ್ ಸ್ವಯಂ ಧ್ವನಿಯನ್ನು ತಡೆದಿದೆ. ದಯವಿಟ್ಟು "ರೋಬೋಟ್ ಧ್ವನಿ ಸಕ್ರಿಯಗೊಳಿಸಿ" ಒತ್ತಿರಿ.',
        RECOGNITION_FAILED: 'ಧ್ವನಿ ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಕೈಯಾರೆ ಆಯ್ಕೆ ಬಳಸಿ.',
      },
      stepSpokenPrompts: {
        intro: 'ನಮಸ್ಕಾರ. ನಿಮ್ಮ ಆರೋಗ್ಯದ ತೊಂದರೆಯ ಬಗ್ಗೆ ಸರಳ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಲಾಗುತ್ತದೆ. ಪ್ರಾರಂಭಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ.',
        symptoms: 'ಇಂದು ನಿಮಗೆ ಯಾವ ಆರೋಗ್ಯ ತೊಂದರೆ ಇದೆ? ಉದಾಹರಣೆಗೆ ಜ್ವರ, ಕೆಮ್ಮು, ತಲೆನೋವು ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆ.',
        duration: 'ಈ ತೊಂದರೆ ಎಷ್ಟು ದಿನಗಳಿಂದ ಇದೆ? ಇಂದು, ಒಂದು ಎರಡು ದಿನ, ಒಂದು ವಾರ ಅಥವಾ ಖಚಿತವಿಲ್ಲ ಎಂದು ಹೇಳಿ.',
        severity: 'ತೊಂದರೆ ಎಷ್ಟು ತೀವ್ರವಾಗಿದೆ? ಸೌಮ್ಯ, ಮಧ್ಯಮ, ತೀವ್ರ ಅಥವಾ ಖಚಿತವಿಲ್ಲ ಎಂದು ಹೇಳಿ.',
        progression: 'ಸಮಸ್ಯೆ ಹೇಗೆ ಬದಲಾಗುತ್ತಿದೆ? ಸುಧಾರಿಸುತ್ತಿದೆ, ಹಾಗೇ ಇದೆ, ಹೆಚ್ಚಾಗುತ್ತಿದೆ ಅಥವಾ ಖಚಿತವಿಲ್ಲ ಎಂದು ಹೇಳಿ.',
        additional: 'ದಯವಿಟ್ಟು ಹೌದು, ಇಲ್ಲ ಅಥವಾ ಖಚಿತವಿಲ್ಲ ಎಂದು ಉತ್ತರಿಸಿ.',
      },
    },
    screeningReport: {
      screenTitle: 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ತಪಾಸಣಾ ವರದಿ',
      screenSubtitle: 'ನಿಮ್ಮ ಭೇಟಿ, ದೈಹಿಕ ಅಳತೆಗಳು ಮತ್ತು ಲಕ್ಷಣಗಳ ಪ್ರಾಥಮಿಕ ತಪಾಸಣಾ ವರದಿ.',
      noPatientTitle: 'ಮೊದಲು ರೋಗಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನೋಂದಾಯಿಸಿ',
      noPatientBody:
        'ತಪಾಸಣಾ ವರದಿಯನ್ನು ನೋಡುವ ಮೊದಲು ದಯವಿಟ್ಟು ರೋಗಿ ನೋಂದಣಿ ಅಥವಾ ಹುಡುಕಾಟ ಪೂರ್ಣಗೊಳಿಸಿ.',
      goToRegistrationCta: 'ರೋಗಿ ನೋಂದಣಿಗೆ ಹೋಗಿ',
      incompleteSessionTitle: 'ತಪಾಸಣೆ ಇನ್ನೂ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ',
      incompleteSessionBody:
        'ದಯವಿಟ್ಟು ಮೊದಲು ಲಕ್ಷಣಗಳ ತಪಾಸಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ. ಅಪೂರ್ಣ ಮಾಹಿತಿಯಿಂದ ವರದಿ ಸಿದ್ಧಪಡಿಸಲಾಗುವುದಿಲ್ಲ.',
      goToSymptomsCta: 'ಲಕ್ಷಣಗಳ ತಪಾಸಣೆ ಪೂರ್ಣಗೊಳಿಸಿ',
      generateReportCta: 'ತಪಾಸಣಾ ವರದಿ ತಯಾರಿಸಿ',
      generatingLabel: 'ವರದಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
      refreshReportCta: 'ಸ್ಥಿತಿ ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      printReportCta: 'ಪ್ರಿಂಟ್ / A4 PDF ಉಳಿಸಿ',
      downloadJsonCta: 'JSON ಡೌನ್‌ಲೋಡ್',
      downloadHtmlCta: 'ಮುದ್ರಿಸಬಹುದಾದ HTML',
      backToDashboardCta: 'ರೋಗಿ ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      backendError: 'ಸ್ಥಳೀಯ ಸರ್ವರ್‌ನಿಂದ ವರದಿಯನ್ನು ತಯಾರಿಸಲು ಅಥವಾ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      reportCodeLabel: 'ವರದಿ ಸಂಖ್ಯೆ',
      generatedAtLabel: 'ತಯಾರಿಸಿದ ಸಮಯ',
      syncStatusLabel: 'ಕ್ಲೌಡ್ ಸಿಂಕ್',
      syncStatuses: {
        pending: 'ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ (ಸಿಂಕ್ ಬಾಕಿ)',
        synced: 'ಕ್ಲೌಡ್‌ಗೆ ಸಿಂಕ್ ಆಗಿದೆ',
      },
      reportStatuses: {
        completed: 'ತಪಾಸಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
        completed_partial_vitals: 'ಪೂರ್ಣಗೊಂಡಿದೆ (ಭಾಗಶಃ / ದೈಹಿಕ ಅಳತೆಗಳಿಲ್ಲದೆ)',
      },
      partialVitalsNotice:
        'ಈ ಸೆಷನ್‌ನಲ್ಲಿ ಕೆಲವು ಅಥವಾ ಎಲ್ಲಾ ದೈಹಿಕ ಅಳತೆಗಳು ಲಭ್ಯವಿಲ್ಲ; ಯಾವುದೇ ನಕಲಿ ಅಂಕಿಅಂಶಗಳನ್ನು ಸೇರಿಸದೆ ಲಭ್ಯವಿರುವ ವಿವರಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ.',
      disclaimerTitle: 'ಪ್ರಮುಖ ತಪಾಸಣಾ ಸೂಚನೆ',
      medicalDisclaimer:
        'ಈ ವರದಿಯು ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ತಪಾಸಣೆಯ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ ಅಥವಾ ಅರ್ಹ ವೈದ್ಯರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
      sections: {
        patientTitle: 'A. ರೋಗಿಯ ಮಾಹಿತಿ',
        patientName: 'ಪೂರ್ಣ ಹೆಸರು',
        patientCode: 'ರೋಗಿ ಕೋಡ್',
        age: 'ವಯಸ್ಸು',
        gender: 'ಲಿಂಗ',
        village: 'ಗ್ರಾಮ / ಸ್ಥಳ',
        preferredLanguage: 'ಆಯ್ದ ಭಾಷೆ',
        screeningDate: 'ತಪಾಸಣೆ ದಿನಾಂಕ',
        screeningTime: 'ತಪಾಸಣೆ ಸಮಯ',
        vitalsTitle: 'B. ದೈಹಿಕ ಅಳತೆಗಳು',
        metricCol: 'ಅಳತೆ',
        valueCol: 'ಮೌಲ್ಯ',
        classificationCol: 'ಮೂಲದ ಸ್ಥಿತಿ',
        sourceCol: 'ಸಾಧನ / ಮೂಲ',
        timestampCol: 'ಅಳತೆ ಸಮಯ',
        bpLabel: 'ರಕ್ತದೊತ್ತಡ (BP)',
        symptomsTitle: 'C. ಲಕ್ಷಣಗಳ ಸಾರಾಂಶ',
        selectedSymptoms: 'ವರದಿಯಾದ ಲಕ್ಷಣಗಳು',
        freeText: 'ರೋಗಿಯ ವಿವರಣೆ',
        voiceConfirmedLabel: 'ದೃಢೀಕರಿಸಿದ ಧ್ವನಿ ಉತ್ತರ',
        voiceYes: 'ಹೌದು (ರೋಗಿಯಿಂದ ದೃಢೀಕರಿಸಲಾಗಿದೆ)',
        voiceNo: 'ಇಲ್ಲ (ಸ್ಪರ್ಶ / ಪಠ್ಯ)',
        assessmentTime: 'ಮೌಲ್ಯಮಾಪನ ಸಮಯ',
        preliminaryTitle: 'D. ಪ್ರಾಥಮಿಕ ತಪಾಸಣಾ ಫಲಿತಾಂಶ',
        classificationLabel: 'ಪ್ರಾಥಮಿಕ ವರ್ಗೀಕರಣ',
        validationStatusLabel: 'ನಿಯಮಗಳ ಸ್ಥಿತಿ',
        recommendedNextStep: 'ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಕ್ರಮ',
        ruleIdsLabel: 'ಸಕ್ರಿಯ ನಿಯಮಗಳು',
        limitationsLabel: 'ತಪಾಸಣೆಯ ಮಿತಿಗಳು',
        reviewTitle: 'E. ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರ ಪರಿಶೀಲನೆ',
        unreviewedNotice: 'ಇನ್ನೂ ಅರ್ಹ ಆರೋಗ್ಯ ವೃತ್ತಿಪರರಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ.',
        reviewedByLabel: 'ಪರಿಶೀಲಿಸಿದವರು',
        reviewedAtLabel: 'ಪರಿಶೀಲಿಸಿದ ಸಮಯ',
        commentsLabel: 'ಸಿಬ್ಬಂದಿ ಟಿಪ್ಪಣಿಗಳು',
        followUpLabel: 'ಮುಂದಿನ ಅನುಸರಣಾ ಸಲಹೆ',
      },
      classifications: {
        REAL: 'REAL (ನೈಜ ಸೆನ್ಸರ್)',
        SIMULATED: 'SIMULATED (ಸಾಫ್ಟ್‌ವೇರ್ ಪ್ರದರ್ಶನ)',
        UNAVAILABLE: 'UNAVAILABLE (ಲಭ್ಯವಿಲ್ಲ)',
        INVALID: 'INVALID (ಅಮಾನ್ಯ)',
      },
    },
    healthRecord: {
      title: 'ರೋಗಿಯ ಆರೋಗ್ಯ ದಾಖಲೆ (ಸಿಬ್ಬಂದಿ ನೋಟ)',
      subtitle: 'ನಿಮ್ಮ ಕೇಂದ್ರದ ವ್ಯಾಪ್ತಿಯಲ್ಲಿನ ಹಿಂದಿನ ವರದಿಗಳು, ಅಳತೆಗಳು, ಲಕ್ಷಣಗಳು ಮತ್ತು ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆಗಳು.',
      selectPatientPrompt: 'ಪೂರ್ಣ ಆರೋಗ್ಯ ದಾಖಲೆಯನ್ನು ನೋಡಲು ಕೆಳಗಿನ ವರದಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ರೋಗಿಯ UUID ನಮೂದಿಸಿ.',
      searchPlaceholder: 'ರೋಗಿಯ UUID ನಮೂದಿಸಿ',
      loadRecordCta: 'ಆರೋಗ್ಯ ದಾಖಲೆ ತೆರೆಯಿರಿ',
      loadingLabel: 'ಆರೋಗ್ಯ ದಾಖಲೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      emptyReports: 'ಈ ಕೇಂದ್ರಕ್ಕೆ ಇನ್ನೂ ಯಾವುದೇ ತಪಾಸಣಾ ವರದಿ ದಾಖಲಾಗಿಲ್ಲ.',
      emptyVitals: 'ಈ ರೋಗಿಗೆ ದೈಹಿಕ ಅಳತೆಗಳು ದಾಖಲಾಗಿಲ್ಲ.',
      emptyAssessments: 'ಈ ರೋಗಿಗೆ ಲಕ್ಷಣ ತಪಾಸಣೆ ದಾಖಲಾಗಿಲ್ಲ.',
      reportsHeading: 'ಹಿಂದಿನ ತಪಾಸಣಾ ವರದಿಗಳು',
      vitalsHeading: 'ದೈಹಿಕ ಅಳತೆಗಳ ಇತಿಹಾಸ',
      assessmentsHeading: 'ಹಿಂದಿನ ಲಕ್ಷಣ ತಪಾಸಣೆಗಳು',
      openReportCta: 'ವರದಿ ಪರಿಶೀಲಿಸಿ',
      reviewFormTitle: 'ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತ / ವೈದ್ಯರ ಪರಿಶೀಲನೆ ದಾಖಲಿಸಿ',
      reviewStatusLabel: 'ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ',
      reviewNoteLabel: 'ಸಿಬ್ಬಂದಿ ಟಿಪ್ಪಣಿ',
      followUpLabel: 'ಅನುಸರಣಾ ಸಲಹೆ',
      saveReviewCta: 'ವರದಿ ಪರಿಶೀಲನೆ ಉಳಿಸಿ',
      savingReviewLabel: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
      reviewSavedNotice: 'ವರದಿ ಪರಿಶೀಲನೆ ಉಳಿಸಲಾಗಿದೆ ಮತ್ತು ಸಿಂಕ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ.',
      loadError: 'ಕೇಂದ್ರದ ವರದಿಗಳು ಅಥವಾ ಆರೋಗ್ಯ ದಾಖಲೆ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      patientCodeFilterLabel: 'ರೋಗಿ',
    },
    voiceKiosk: {
      robotName: 'ಆರೋಗ್ಯ ಮಿತ್ರ',
      staffAccessCta: 'ಸಿಬ್ಬಂದಿ ವಿಭಾಗ',
      manualFallbackViewCta: 'ಕೈಪಿಡಿ ಫಾರ್ಮ್‌ಗಳಿಗೆ ಬದಲಿಸಿ',
      returnToAssistantCta: 'ರೋಬೋಟ್ ಸಹಾಯಕಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      startVoiceSessionCta: 'ಧ್ವನಿ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ',
      tapToSpeakCta: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
      stopListeningCta: 'ಆಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      repeatPromptCta: 'ಮತ್ತೆ ಕೇಳಿ',
      confirmAnswerCta: 'ದೃಢೀಕರಿಸಿ',
      tryAgainCta: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      editTextCta: 'ಪಠ್ಯ ಸರಿಪಡಿಸಿ',
      typeInsteadCta: 'ಬದಲಿಗೆ ಟೈಪ್ ಮಾಡಿ',
      skipOptionalCta: 'ಬಿಟ್ಟುಬಿಡಿ (ಐಚ್ಛಿಕ)',
      yesCta: 'ಹೌದು',
      noCta: 'ಇಲ್ಲ',
      notSureCta: 'ಖಚಿತವಿಲ್ಲ',
      newVisitCta: 'ಮೊದಲ ಭೇಟಿ (ಹೊಸ ರೋಗಿ)',
      returningVisitCta: 'ಹಿಂದೆ ಬಂದಿದ್ದೇನೆ',
      continueToAssessmentCta: 'ತಪಾಸಣಾ ವರದಿ ತಯಾರಿಸಿ',
      finishSessionCta: 'ಮುಗಿಸಿ ಮತ್ತು ತೆರವುಗೊಳಿಸಿ',
      stillTherePrompt: 'ನೀವು ಇನ್ನೂ ಇಲ್ಲಿದ್ದೀರಾ? ಮುಂದುವರಿಸಲು ಅಥವಾ ಭೇಟಿ ಮುಗಿಸಲು ಒತ್ತಿರಿ.',
      stayHereCta: 'ಹೌದು, ಮುಂದುವರಿಸಿ',
      endSessionNowCta: 'ಭೇಟಿ ಮುಗಿಸಿ ಮತ್ತು ತೆರೆ ತೆರವುಗೊಳಿಸಿ',
      textSizeLargeCta: 'ದೊಡ್ಡ ಅಕ್ಷರ',
      highContrastCta: 'ಹೆಚ್ಚು ಸ್ಪಷ್ಟತೆ',
      muteAudioCta: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
      unmuteAudioCta: 'ಧ್ವನಿ ಆನ್ ಮಾಡಿ',
      enableAudioRecoveryCta: 'ರೋಬೋಟ್ ಧ್ವನಿ ಸಕ್ರಿಯಗೊಳಿಸಲು ಒತ್ತಿರಿ',
      audioAutoplayNotice: 'ಬ್ರೌಸರ್ ಸ್ವಯಂ ಧ್ವನಿಯನ್ನು ತಡೆದಿದೆ. ದಯವಿಟ್ಟು "ರೋಬೋಟ್ ಧ್ವನಿ ಸಕ್ರಿಯಗೊಳಿಸಿ" ಒತ್ತಿರಿ.',
      cameraPresenceLabel: 'ಕ್ಯಾಮೆರಾ ಉಪಸ್ಥಿತಿ',
      cameraStates: {
        active: 'ಸ್ಥಳೀಯವಾಗಿ ಗಮನಿಸಲಾಗುತ್ತಿದೆ',
        visitorPresent: 'ಸಂದರ್ಶಕರು ಹಾಜರಿದ್ದಾರೆ',
        paused: 'ಕ್ಯಾಮೆರಾ ವಿರಾಮ (ಪ್ರಾರಂಭ ಒತ್ತಿರಿ)',
        unavailable: 'ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ (ಕೈಪಿಡಿ ಮೋಡ್)',
        denied: 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ಇಲ್ಲ',
      },
      privacyCameraBadge: 'ಸ್ಥಳೀಯ ಉಪಸ್ಥಿತಿ ಮಾತ್ರ — ಮುಖ ಗುರುತಿಸುವಿಕೆ ಅಥವಾ ಫೋಟೋ ಉಳಿಸುವಿಕೆ ಇಲ್ಲ.',
      micReadyLabel: 'ಮೈಕ್ರೋಫೋನ್ ಸಿದ್ಧವಾಗಿದೆ',
      micListeningLabel: 'ಆಲಿಸುತ್ತಿದೆ... ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ',
      speakingLabel: 'ರೋಬೋಟ್ ಮಾತನಾಡುತ್ತಿದೆ...',
      voiceOutputUnavailableHint: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಲಭ್ಯವಿಲ್ಲ — ದಯವಿಟ್ಟು ಪರದೆಯ ಮೇಲಿನ ದೊಡ್ಡ ಪಠ್ಯವನ್ನು ಓದಿ.',
      robotStates: {
        IDLE: 'ಸಂದರ್ಶಕರಿಗಾಗಿ ಸಿದ್ಧವಾಗಿದೆ',
        VISITOR_DETECTED: 'ಸಂದರ್ಶಕರು ಬಂದಿದ್ದಾರೆ',
        GREETING: 'ಸ್ವಾಗತಿಸುತ್ತಿದೆ',
        LANGUAGE_SELECTION: 'ಭಾಷೆ ಆಯ್ಕೆ',
        LISTENING: 'ಆಲಿಸುತ್ತಿದೆ',
        PROCESSING: 'ಉತ್ತರ ಅರ್ಥೈಸುತ್ತಿದೆ',
        SPEAKING: 'ಮಾತನಾಡುತ್ತಿದೆ',
        ASKING_QUESTION: 'ನಿಮ್ಮ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ',
        MEASUREMENT_GUIDANCE: 'ಸೆನ್ಸರ್ ಮಾರ್ಗದರ್ಶನ',
        ASSESSMENT: 'ತಪಾಸಣೆ ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ',
        RESULT_EXPLANATION: 'ಪ್ರಾಥಮಿಕ ಫಲಿತಾಂಶ ವಿವರಿಸುತ್ತಿದೆ',
        ERROR: 'ಗಮನ ಅಗತ್ಯವಿದೆ',
        SESSION_ENDING: 'ಸುರಕ್ಷಿತವಾಗಿ ಮುಗಿಸುತ್ತಿದೆ',
      },
      stageProgressLabels: {
        welcome: 'ಸ್ವಾಗತ',
        language: 'ಭಾಷೆ',
        symptoms: 'ಲಕ್ಷಣಗಳು',
        detailsConsent: 'ವಿವರ ಮತ್ತು ಒಪ್ಪಿಗೆ',
        vitals: 'ಅಳತೆಗಳು',
        report: 'ವರದಿ',
      },
      prompts: {
        idle: 'ನಮಸ್ಕಾರ! ಹತ್ತಿರ ಬನ್ನಿ ಅಥವಾ ಪ್ರಾರಂಭಿಸಲು "ಧ್ವನಿ ತಪಾಸಣೆ ಪ್ರಾರಂಭಿಸಿ" ಒತ್ತಿರಿ.',
        greeting: 'ನಮಸ್ಕಾರ! ಆರೋಗ್ಯಪಾಡ್‌ಗೆ ಸ್ವಾಗತ. ನಾನು ಆರೋಗ್ಯ ಮಿತ್ರ, ನಿಮ್ಮ ಆರೋಗ್ಯ ತಪಾಸಣಾ ಸಹಾಯಕ.',
        chooseLanguage: 'ನಿಮಗೆ ಯಾವ ಭಾಷೆ ಬೇಕು? ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್?',
        askSymptoms: 'ನಿಮಗೆ ಈಗ ಏನು ತೊಂದರೆ ಇದೆ? ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ ಹೇಳಿ.',
        confirmSymptomsTemplate: 'ನನಗೆ ಕೇಳಿಸಿದ್ದು: {summary}. ಇದು ಸರಿಯೇ?',
        patientMode: 'ಇದು ನಿಮ್ಮ ಮೊದಲ ಭೇಟಿಯೇ ಅಥವಾ ನೀವು ಹಿಂದೆ ಆರೋಗ್ಯಪಾಡ್‌ಗೆ ಬಂದಿದ್ದೀರಾ?',
        returningLookup: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ ರೋಗಿಯ ಕೋಡ್ ಹೇಳಿ.',
        askName: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಏನು?',
        askAge: 'ನಿಮ್ಮ ವಯಸ್ಸು ಎಷ್ಟು (ವರ್ಷಗಳಲ್ಲಿ)?',
        askGender: 'ನಿಮ್ಮ ಲಿಂಗವನ್ನು ತಿಳಿಸಿ: ಮಹಿಳೆ, ಪುರುಷ ಅಥವಾ ಇತರೆ.',
        askVillage: 'ನೀವು ಯಾವ ಊರು ಅಥವಾ ಗ್ರಾಮದಿಂದ ಬಂದಿದ್ದೀರಿ?',
        askMobile: 'ನಿಮ್ಮ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಇದ್ದರೆ ತಿಳಿಸಿ, ಅಥವಾ ಬಿಟ್ಟುಬಿಡಿ ಒತ್ತಿರಿ.',
        askConsent: 'ನಿಮ್ಮ ತಪಾಸಣಾ ಮಾಹಿತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲು ಮತ್ತು ಆರೋಗ್ಯ ಸಿಬ್ಬಂದಿಯೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ನೀವು ಒಪ್ಪುತ್ತೀರಾ?',
        vitalsGuidance:
          'ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಜೀವಸೂಚಕ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ (ಅಳೆಯದಿದ್ದರೆ ಖಾಲಿ ಬಿಡಿ).',
        generatingReport: 'ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಪ್ರಾಥಮಿಕ ತಪಾಸಣಾ ವರದಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇನೆ.',
        reportReady: 'ನಿಮ್ಮ ತಪಾಸಣಾ ವರದಿ ಸಿದ್ಧವಾಗಿದೆ. ದಯವಿಟ್ಟು ಎಚ್ಚರಿಕೆ ಸೂಚನೆ ಮತ್ತು ಮುಂದಿನ ಸಲಹೆಯನ್ನು ನೋಡಿ.',
        sessionEnding: 'ಆರೋಗ್ಯಪಾಡ್‌ಗೆ ಭೇಟಿ ನೀಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಿಮಗೆ ಉತ್ತಮ ಆರೋಗ್ಯವಿರಲಿ!',
        confirmHeardPrefix: 'ನೀವು ಹೇಳಿದ್ದು ಇದೇನಾ:',
        unclearRetry: 'ಕ್ಷಮಿಸಿ, ಅದು ಸ್ಪಷ್ಟವಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ ಅಥವಾ ಕೆಳಗಿನ ಆಯ್ಕೆ ಒತ್ತಿರಿ.',
      },
      spokenReportIntro: '{name} ಅವರ ತಪಾಸಣಾ ಸಾರಾಂಶ: ಪ್ರಾಥಮಿಕ ವರ್ಗ',
      spokenReportSimulatedNote: 'ದೈಹಿಕ ಅಳತೆಗಳು ಸಾಫ್ಟ್‌ವೇರ್ ಸಿಮ್ಯುಲೇಶನ್ ಮಾದರಿಯಲ್ಲಿವೆ, ನಿಜವಾದ ರೋಗಿಯ ಅಳತೆಗಳಲ್ಲ',
      spokenReportRealNote: 'ಈ ಭೇಟಿಯ ಸೆನ್ಸರ್ ಅಳತೆಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ',
      spokenReportUnavailableNote: 'ಈ ಭೇಟಿಯಲ್ಲಿ ದೈಹಿಕ ಅಳತೆಗಳು ಲಭ್ಯವಿರಲಿಲ್ಲ',
      conversationLogTitle: 'ಸಂಭಾಷಣೆ ವಿವರ',
      typePlaceholder: 'ಅಥವಾ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...',
      sendTypedCta: 'ಕಳುಹಿಸಿ',
      consentConfirmCta: 'ಹೌದು, ನಾನು ಒಪ್ಪುತ್ತೇನೆ ಮತ್ತು ಉಳಿಸಿ',
    },
    staffSetup: {
      title: 'ಸಿಬ್ಬಂದಿ ಕಿಯೋಸ್ಕ್ ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಧ್ವನಿ ಸೆಟಪ್',
      subtitle: 'ಸ್ಥಳೀಯ ಕ್ಯಾಮೆರಾ, ಆಡಿಯೋ ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ, ಮೈಕ್ರೋಫೋನ್ ಮತ್ತು ಭಾಷಾವಾರು ಧ್ವನಿ ಪರೀಕ್ಷೆಯನ್ನು ನಿರ್ವಹಿಸಿ.',
      audioSectionTitle: '1. ಬ್ರೌಸರ್ ಆಡಿಯೋ ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ ಮತ್ತು ಸ್ಪೀಕರ್ ಪರೀಕ್ಷೆ',
      activateAudioCta: 'ಕಿಯೋಸ್ಕ್ ಆಡಿಯೋ ಸಕ್ರಿಯಗೊಳಿಸಿ',
      audioActiveBadge: 'ಆಡಿಯೋ ಸಕ್ರಿಯವಾಗಿದೆ',
      audioNotActivatedBadge: 'ಸ್ವಯಂ ಸ್ವಾಗತಕ್ಕಾಗಿ ಮೊದಲು ಸಕ್ರಿಯಗೊಳಿಸಿ',
      cameraSectionTitle: '2. ಸ್ಥಳೀಯ ಕ್ಯಾಮೆರಾ ಉಪಸ್ಥಿತಿ ಸೆನ್ಸರ್',
      enableCameraCta: 'ಸ್ಥಳೀಯ ಕ್ಯಾಮೆರಾ ಉಪಸ್ಥಿತಿ ಆನ್ ಮಾಡಿ',
      disableCameraCta: 'ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಿ',
      cameraPrivacyDisclosure: 'ಗೌಪ್ಯತೆ ಖಚಿತತೆ: ಕ್ಯಾಮೆರಾ ಕೇವಲ ಸ್ಥಳೀಯ ಚಲನೆ ಮಾತ್ರ ಗಮನಿಸುತ್ತದೆ. ಯಾವುದೇ ಮುಖ ಗುರುತಿಸುವಿಕೆ ಅಥವಾ ಫೋಟೋ ಉಳಿಸುವಿಕೆ ಇಲ್ಲ.',
      micTestCta: 'ಮೈಕ್ರೋಫೋನ್ ಪರೀಕ್ಷಿಸಿ',
      micWorkingBadge: 'ಮೈಕ್ರೋಫೋನ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
      speakerTestCta: 'ಧ್ವನಿ ಪರೀಕ್ಷಿಸಿ',
      voiceAvailabilityTitle: '3. ಭಾಷಾವಾರು ಧ್ವನಿ ಮತ್ತು TTS ಲಭ್ಯತೆ',
      voiceAvailableLabel: 'ಧ್ವನಿ ಲಭ್ಯವಿದೆ',
      voiceMissingLabel: 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಪ್ಯಾಕ್ ಇಲ್ಲ',
      resetSessionCta: 'ರೋಗಿಯ ಸೆಷನ್ ತೆರವುಗೊಳಿಸಿ',
      sessionResetNotice: 'ಸಕ್ರಿಯ ರೋಗಿಯ ಸೆಷನ್ ಸುರಕ್ಷಿತವಾಗಿ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.',
      openClassicFallbackCta: 'ಸಾಂಪ್ರದಾಯಿಕ ಹಂತದ ಪರದೆಗಳನ್ನು ತೆರೆಯಿರಿ (ಸಿಬ್ಬಂದಿ ಸಹಾಯ)',
    },
    careGuidance: {
      sectionTitle: 'ವೈದ್ಯರು ಅನುಮೋದಿಸಿದ ಆರೈಕೆ ಮಾರ್ಗದರ್ಶನ',
      noGuidanceNotice: 'ಇನ್ನೂ ಯಾವುದೇ ವೈದ್ಯರ ಅನುಮೋದಿತ ಸಲಹೆ ಅಥವಾ ಔಷಧಿ ಸೇರಿಸಲಾಗಿಲ್ಲ.',
      doctorApprovedBadge: 'ವೈದ್ಯರು ಅನುಮೋದಿಸಿದ',
      clinicianLabel: 'ಅನುಮೋದಿಸಿದವರು',
      recommendationLabel: 'ಅನುಮೋದಿತ ಸಲಹೆಗಳು',
      medicineLabel: 'ಸೂಚಿಸಿದ ಔಷಧಿ',
      dosageLabel: 'ಪ್ರಮಾಣ',
      durationLabel: 'ಅವಧಿ',
      safetyVerifiedNote: 'ಅಲರ್ಜಿ ಮತ್ತು ಅಡ್ಡಪರಿಣಾಮ ಪರಿಶೀಲನೆಯನ್ನು ವೈದ್ಯರು ಪೂರ್ಣಗೊಳಿಸಿದ್ದಾರೆ.',
      readOnlyPatientNotice: 'ಓದಲು ಮಾತ್ರ. ಅಧಿಕೃತ ವೈದ್ಯರು ಮಾತ್ರ ಔಷಧಿಗಳನ್ನು ಅನುಮೋದಿಸಬಹುದು.',
      doctorFormTitle: 'ವೈದ್ಯರ ಆರೈಕೆ ಮಾರ್ಗದರ್ಶನ ದಾಖಲಿಸಿ (ವೈದ್ಯರಿಗೆ ಮಾತ್ರ)',
      allergyCheckedLabel: 'ಅಲರ್ಜಿ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
      contraindicationCheckedLabel: 'ಪ್ರತಿಬಂಧಕ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
      saveGuidanceCta: 'ಅನುಮೋದಿಸಿ ಮತ್ತು ಉಳಿಸಿ',
      guidanceSavedNotice: 'ವೈದ್ಯರು ಅನುಮೋದಿಸಿದ ಮಾರ್ಗದರ್ಶನವನ್ನು ಉಳಿಸಲಾಗಿದೆ.',
      doctorOnlyNotice: 'ನಿಯೋಜಿತ ವೈದ್ಯರು ಮಾತ್ರ ಔಷಧಿ ಮಾರ್ಗದರ್ಶನವನ್ನು ರಚಿಸಬಹುದು.',
    },
    blueprints: {
      consultation: {
        title: 'ದೂರಸ್ಥ ವೈದ್ಯರ ಸಲಹೆ',
        subtitle: 'ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿರುವಾಗ ವೈದ್ಯರೊಂದಿಗೆ ಸಂಪರ್ಕ.',
        milestoneTag: 'ಮೈಲಿಗಲ್ಲು 9 ರಲ್ಲಿ ಸಿದ್ಧವಾಗಲಿದೆ',
        plannedCapabilities: [
          'ವೈದ್ಯರ ಲಭ್ಯತೆ ಪರಿಶೀಲನೆ',
          'ಸಲಹಾ ವಿನಂತಿ ಮತ್ತು ವೀಡಿಯೊ ಸಂಪರ್ಕ',
          'ಆಫ್‌ಲೈನ್ ಇದ್ದಾಗ ಸ್ಪಷ್ಟ ಅಲಭ್ಯತೆಯ ಸೂಚನೆ',
        ],
        offlineSupportNote: 'ಇಂಟರ್ನೆಟ್ ಇದ್ದಾಗ ಮಾತ್ರ ಲಭ್ಯವಿರುತ್ತದೆ.',
      },
    },
  },
  hi: {
    brand: {
      name: 'आरोग्यपॉड (AarogyaPod)',
      tagline: 'स्मार्ट स्वचालित ग्रामीण स्वास्थ्य केंद्र',
      stationLabel: 'स्टेशन AAROGYAPOD_001',
    },
    common: {
      skipToContent: 'मुख्य सामग्री पर जाएँ',
      backHome: 'मुख्य पृष्ठ',
      changeLanguage: 'भाषा',
      emergencyHelp: 'आपातकालीन मदद',
      onlineLabel: 'ऑनलाइन',
      offlineLabel: 'ऑफ़लाइन मोड',
      offlineSimulatorToggle: 'ऑफ़लाइन परीक्षण',
      autoNetworkLabel: 'नेटवर्क: ऑटो',
      forcedOfflineLabel: 'नेटवर्क: परीक्षित ऑफ़लाइन',
      safetyDisclaimerTitle: 'चिकित्सा सुरक्षा सूचना',
      safetyDisclaimerBody:
        'आरोग्यपॉड केवल प्रारंभिक स्वास्थ्य जांच में सहायता करता है। यह डॉक्टर नहीं है और न ही बीमारी का निदान या दवा लिखता है। कृपया योग्य डॉक्टर से परामर्श लें।',
      milestoneBadgePrefix: 'माइलस्टोन',
      foundationStatus: 'डिज़ाइन तैयार — बैकएंड सेवाएँ अगले चरण में',
      goToScreen: 'खोलें',
      previousScreen: 'पिछला',
      nextScreen: 'अगला',
      close: 'बंद करें',
      requiredMarker: 'आवश्यक',
      optionalMarker: 'वैकल्पिक',
      errorPrefix: 'त्रुटि:',
      footerStatus: 'माइलस्टोन 8: जांच रिपोर्ट और रोगी स्वास्थ्य रिकॉर्ड',
    },
    nav: {
      welcome: 'स्वागत',
      language: 'भाषा',
      registration: 'पंजीकरण',
      dashboard: 'रोगी डैशबोर्ड',
      symptoms: 'लक्षण',
      vitals: 'शारीरिक जांच',
      assessment: 'प्रारंभिक रिपोर्ट',
      report: 'स्वास्थ्य रिपोर्ट',
      consultation: 'डॉक्टर परामर्श',
      admin: 'प्रशासन स्थिति',
    },
    welcome: {
      badge: 'सरल टच-फ्रेंडली स्वास्थ्य कियोस्क',
      headline: 'आपके गाँव में सरल और सुरक्षित प्रारंभिक स्वास्थ्य जांच',
      subheadline:
        'कन्नड़, अंग्रेज़ी या हिंदी में अपने लक्षण बताएं, बुनियादी शारीरिक जांच कराएं और प्रारंभिक स्वास्थ्य सारांश पाएं — बिना इंटरनेट के भी।',
      startScreeningCta: 'स्वास्थ्य जांच शुरू करें',
      selectLanguageCta: 'भाषा चुनें (ಕನ್ನಡ / English / हिन्दी)',
      quickStepsTitle: 'जांच की आसान प्रक्रिया',
      steps: [
        {
          title: '1. भाषा चुनें और पंजीकरण करें',
          description: 'अपनी भाषा चुनें और सहमति के साथ बुनियादी जानकारी दर्ज करें।',
        },
        {
          title: '2. लक्षण बताएं और जांच करें',
          description: 'बोलकर या लिखकर समस्या बताएं; हृदय गति, SpO2, तापमान और बीपी मापें।',
        },
        {
          title: '3. रिपोर्ट देखें और डॉक्टर से जुड़ें',
          description: 'अपनी डिजिटल रिपोर्ट पाएं या इंटरनेट होने पर डॉक्टर से परामर्श मांगें।',
        },
      ],
      offlineReadyNote: 'बुनियादी जांच बिना इंटरनेट के चलती है और नेटवर्क आते ही सुरक्षित रूप से सिंक होती है।',
    },
    languageScreen: {
      title: 'अपनी पसंदीदा भाषा चुनें',
      subtitle: 'सभी बटन, निर्देश और स्वास्थ्य जानकारी तुरंत आपकी चुनी भाषा में बदल जाएंगे।',
      activeLabel: 'चयनित',
      selectInstruction: 'भाषा बदलने के लिए नीचे बड़े कार्ड पर टैप करें:',
      continueToWelcome: 'स्वागत पृष्ठ पर लौटें',
      continueToRegistration: 'रोगी पंजीकरण पर आगे बढ़ें',
    },
    emergencyDialog: {
      title: 'आपातकालीन सहायता चेतावनी',
      description:
        'इसका उपयोग केवल तभी करें जब रोगी को तेज़ सीने में दर्द, सांस लेने में कठिनाई, बेहोशी या तत्काल चिकित्सा मदद की आवश्यकता हो।',
      callNotice:
        'माइलस्टोन 5 में, यह भौतिक ESP32 आपातकालीन बटन से जुड़कर तुरंत बैकएंड को अलर्ट भेजेगा।',
      deviceInfo: 'कियोस्क आईडी: AAROGYAPOD_001',
      confirmTrigger: 'आपातकालीन सूचना की पुष्टि करें',
      cancel: 'रद्द करें — सुरक्षित लौटें',
      recordedNote: 'माइलस्टोन 1 में आपातकालीन सूचना स्थानीय रूप से दर्ज की गई।',
    },
    patientEntry: {
      title: 'रोगी पंजीकरण और खोज',
      subtitle: 'चुनें कि आप पहली बार पंजीकरण कर रहे हैं या पहले भी इस केंद्र पर आ चुके हैं।',
      newPatientTitle: 'नया रोगी',
      newPatientDesc: 'बुनियादी जानकारी दर्ज करें, सहमति दें और अपनी रोगी आईडी प्राप्त करें।',
      returningPatientTitle: 'पुराना रोगी',
      returningPatientDesc: 'अपनी रोगी आईडी या मोबाइल नंबर से अपना मौजूदा रिकॉर्ड खोजें।',
      storageNoticeTitle: 'स्थानीय स्टेशन संग्रहण (FastAPI + SQLite)',
      storageNoticeBody:
        'रोगी रिकॉर्ड और सहमति को स्थानीय FastAPI बैकएंड द्वारा सत्यापित कर SQLite में सहेजा जाता है। क्लाउड Supabase सिंक माइलस्टोन 4 और 8 में आएगा।',
      activeSessionBanner: 'सक्रिय रोगी सत्र लोड है:',
      openDashboardCta: 'रोगी डैशबोर्ड खोलें',
    },
    registrationForm: {
      heading: 'नए रोगी का विवरण',
      subheading: 'केवल आवश्यक जांच विवरण ही लिए जाते हैं। आवश्यक चिह्नित फ़ील्ड भरना ज़रूरी है।',
      fullNameLabel: 'पूरा नाम',
      fullNameHint: 'रोगी का पूरा नाम लिखें (कम से कम 2 अक्षर)।',
      ageModeLegend: 'आयु या जन्म तिथि',
      ageModeYearsOption: 'आयु दर्ज करें (वर्ष)',
      ageModeDobOption: 'जन्म तिथि दर्ज करें',
      ageYearsLabel: 'आयु (वर्षों में)',
      ageYearsHint: '0 से 125 के बीच एक पूर्ण संख्या लिखें।',
      dobLabel: 'जन्म तिथि',
      dobHint: 'ऐसी सही जन्म तिथि चुनें जो भविष्य की न हो।',
      genderLegend: 'लिंग',
      genderOptions: {
        female: 'महिला',
        male: 'पुरुष',
        other: 'अन्य',
        prefer_not_to_say: 'बताना नहीं चाहते',
      },
      mobileLabel: 'मोबाइल नंबर',
      mobileHint: 'वैकल्पिक। बाद में रिकॉर्ड खोजने के लिए 10 अंकों का नंबर दर्ज करें (जैसे 9876543210)।',
      villageLabel: 'गाँव / कस्बा / स्थान',
      villageHint: 'अपने गाँव, वार्ड या नज़दीकी कस्बे का नाम लिखें।',
      preferredLanguageLabel: 'पसंदीदा भाषा',
      preferredLanguageHint: 'रिपोर्ट और कियोस्क निर्देश इसी भाषा में दिखेंगे।',
      reviewConsentCta: 'सहमति देखें और आगे बढ़ें',
      cancelCta: 'रद्द करें',
      validationSummaryTitle: 'कृपया नीचे दिए गए फ़ील्ड जांचें:',
      errors: {
        fullNameRequired: 'कृपया रोगी का पूरा नाम दर्ज करें।',
        fullNameLength: 'पूरा नाम 2 से 100 अक्षरों के बीच होना चाहिए।',
        ageRequired: 'कृपया रोगी की आयु दर्ज करें।',
        ageRange: 'आयु 0 से 125 के बीच की पूर्ण संख्या होनी चाहिए।',
        dobRequired: 'कृपया रोगी की जन्म तिथि चुनें।',
        dobInvalid: 'कृपया सही जन्म तिथि दर्ज करें जो भविष्य की न हो।',
        genderRequired: 'कृपया लिंग विकल्प चुनें।',
        mobileInvalid: 'सही 10 अंकों का मोबाइल नंबर दर्ज करें या इसे खाली छोड़ दें।',
        villageRequired: 'कृपया अपने गाँव या स्थान का नाम दर्ज करें।',
        villageLength: 'गाँव या स्थान का नाम 2 से 120 अक्षरों के बीच होना चाहिए।',
      },
    },
    consent: {
      heading: 'रोगी सहमति और गोपनीयता समीक्षा',
      subheading: 'पंजीकरण सहेजने से पहले कृपया नीचे दी गई जानकारी ध्यान से पढ़ें।',
      patientReviewTitle: 'सहेजा जाने वाला पंजीकरण सारांश',
      explanationTitle: 'आपकी जानकारी का उपयोग कैसे किया जाता है',
      points: [
        'आरोग्यपॉड बुनियादी रोगी विवरण (नाम, आयु/जन्म तिथि, लिंग, गाँव, वैकल्पिक मोबाइल) और जांच माप एकत्र करता है।',
        'आपकी जानकारी का उपयोग केवल प्रारंभिक स्वास्थ्य जांच सारांश तैयार करने और स्टेशन विज़िट रिकॉर्ड रखने के लिए किया जाता है।',
        'आरोग्यपॉड किसी योग्य डॉक्टर का विकल्प नहीं है। यह स्वतंत्र रूप से रोग का निदान या दवा नहीं लिखता।',
        'इंटरनेट और ऑनलाइन AI/क्लाउड सेवाएँ सक्षम होने पर, आपकी सहमति और सुरक्षा नियमों के तहत संबंधित जांच जानकारी प्रोसेस की जा सकती है।',
      ],
      checkboxLabel:
        'मैंने यह स्पष्टीकरण पढ़ और समझ लिया है, और मैं प्रारंभिक स्वास्थ्य जांच के लिए अपने बुनियादी विवरण एकत्र करने और प्रोसेस करने की सहमति देता/देती हूँ।',
      checkboxRequiredError:
        'पंजीकरण सहेजने से पहले आपको ऊपर दिए गए सहमति बॉक्स पर टिक करना होगा।',
      versionLabel: 'सहमति संस्करण',
      confirmAndSaveCta: 'सहमति की पुष्टि करें और पंजीकरण पूरा करें',
      savingLabel: 'पंजीकरण सहेजा जा रहा है...',
      backToEditCta: 'विवरण संपादित करने लौटें',
      cancelRegistrationCta: 'पंजीकरण रद्द करें',
      storageSaveError:
        'स्थानीय बैकएंड डेटाबेस में पंजीकरण सहेजा नहीं जा सका। कृपया पुनः प्रयास करें।',
      backendUnavailableError:
        'स्थानीय आरोग्यपॉड बैकएंड सर्वर उपलब्ध नहीं है। कृपया सुनिश्चित करें कि FastAPI चल रहा है और पुनः प्रयास करें।',
      validationSaveError:
        'कुछ पंजीकरण विवरण सर्वर सत्यापन में विफल रहे। कृपया वापस जाकर अपने विवरण जांचें।',
      duplicateCodeError:
        'इस कोड के साथ एक रोगी रिकॉर्ड पहले से मौजूद है। कृपया पुनः प्रयास करें।',
    },
    returningPatient: {
      heading: 'पुराना रोगी खोजें',
      subheading: 'अपनी रोगी आईडी (जैसे AP-XXXX-XXXX या UUID) या 10 अंकों के मोबाइल नंबर से खोजें।',
      queryLabel: 'रोगी आईडी या मोबाइल नंबर',
      queryHint: 'अपना AP-... कोड, पूरा रोगी UUID, या पंजीकृत 10 अंकों का मोबाइल नंबर दर्ज करें।',
      searchCta: 'रोगी खोजें',
      searchingLabel: 'खोजा जा रहा है...',
      clearSearchCta: 'साफ़ करें',
      invalidQueryError: 'कृपया सही रोगी आईडी (कम से कम 4 अक्षर) या 10 अंकों का मोबाइल नंबर दर्ज करें।',
      noMatchTitle: 'कोई मिलता-जुलता रोगी नहीं मिला',
      noMatchBody:
        'इस डिवाइस पर उस आईडी या मोबाइल नंबर से कोई पंजीकृत रोगी नहीं मिला। जानकारी जांचें या नए रोगी के रूप में पंजीकरण करें।',
      switchToNewCta: 'नए रोगी के रूप में पंजीकरण करें',
      multipleMatchTitle: 'एक से अधिक रोगी मिले',
      multipleMatchBody:
        'इस नंबर से एक से अधिक रोगी जुड़े हैं। आगे बढ़ने से पहले नीचे से सही रोगी चुनें:',
      singleMatchTitle: 'मिलता-जुलता रोगी मिल गया',
      selectPatientCta: 'यह रोगी चुनें',
      confirmProceedCta: 'पुष्टि करें और रोगी डैशबोर्ड खोलें',
      storageErrorTitle: 'रोगी रिकॉर्ड खोजने में समस्या हुई',
      backendUnavailableError:
        'स्थानीय आरोग्यपॉड बैकएंड सर्वर उपलब्ध नहीं है। FastAPI सेवा शुरू करें और पुनः खोजें पर क्लिक करें।',
      retrySearchCta: 'पुनः खोजें',
      registeredOnLabel: 'पंजीकरण तिथि',
      patientIdLabel: 'रोगी आईडी',
      villageLabel: 'गाँव / स्थान',
      mobileLabel: 'मोबाइल',
      notProvided: 'उपलब्ध नहीं',
    },
    patientDashboard: {
      noPatientTitle: 'अभी कोई रोगी चयनित नहीं है',
      noPatientBody:
        'आपकी जांच की प्रगति और रिपोर्ट ट्रैक करने के लिए पहले नया रोगी पंजीकृत करें या पुराना रोगी खोजें।',
      goToRegistrationCta: 'रोगी पंजीकरण पर जाएँ',
      welcomePrefix: 'स्वागत है,',
      patientCardTitle: 'सक्रिय रोगी प्रोफ़ाइल',
      patientIdLabel: 'रोगी आईडी (UUID)',
      patientCodeLabel: 'कियोस्क शॉर्ट कोड',
      preferredLanguageLabel: 'पसंदीदा भाषा',
      registrationDateLabel: 'पंजीकरण तिथि',
      villageLabel: 'गाँव / स्थान',
      ageGenderLabel: 'आयु और लिंग',
      consentStatusLabel: 'सहमति स्थिति',
      consentVerifiedValue: 'स्वीकृत',
      storageBadgeTitle: 'स्थानीय SQLite डेटाबेस में सहेजा गया (FastAPI)',
      storageBadgeBody:
        'इस स्टेशन पर FastAPI और SQLite के माध्यम से सहेजा गया है। क्लाउड Supabase सिंक माइलस्टोन 4 और 8 में आएगा।',
      workflowTitle: 'स्वास्थ्य जांच कार्यप्रवाह प्रगति',
      workflowNoScreeningNote:
        'पंजीकरण पूरा हो गया है। अभी तक कोई शारीरिक जांच, लक्षण विश्लेषण या चिकित्सीय जांच नहीं हुई है।',
      statusCompleted: 'पूर्ण',
      statusNotStarted: 'शुरू नहीं हुआ',
      steps: [
        {
          id: 'registration',
          title: 'रोगी पंजीकरण और सहमति',
          detail: 'बुनियादी प्रोफ़ाइल और स्पष्ट सहमति स्थानीय रूप से सहेजी गई।',
        },
        {
          id: 'symptoms',
          title: 'बहुभाषी लक्षण संग्रह',
          detail: 'आवाज़/टेक्स्ट संग्रह माइलस्टोन 6 और 7 में निर्धारित।',
        },
        {
          id: 'vitals',
          title: 'शारीरिक माप (Vitals)',
          detail: 'ESP32 सेंसर और सिमुलेशन माइलस्टोन 5 में निर्धारित।',
        },
        {
          id: 'assessment',
          title: 'प्रारंभिक जांच सारांश',
          detail: 'हाइब्रिड AI और सुरक्षा नियम माइलस्टोन 6 और 8 में निर्धारित।',
        },
        {
          id: 'report',
          title: 'डिजिटल स्वास्थ्य रिपोर्ट',
          detail: 'डाउनलोड करने योग्य रिपोर्ट माइलस्टोन 9 में निर्धारित।',
        },
      ],
      nextStepsTitle: 'अगला कदम नेविगेशन',
      startSymptomsCta: 'लक्षण स्क्रीन पर जाएँ (ब्लूप्रिंट)',
      startVitalsCta: 'शारीरिक जांच शुरू करें',
      viewReportBlueprintCta: 'रिपोर्ट स्क्रीन देखें (ब्लूप्रिंट)',
      switchPatientCta: 'दूसरा रोगी बदलें या पंजीकृत करें',
      yearsSuffix: 'वर्ष',
    },
    adminDashboard: {
      title: 'स्टेशन स्थिति, सिंक और स्टाफ प्रवेश',
      subtitle:
        'स्थानीय SQLite, FastAPI बैकएंड, Supabase क्लाउड स्थिति और लंबित ऑफ़लाइन रिकॉर्ड सिंक देखें।',
      noPatientLoginBanner:
        'रोगियों को जांच के लिए कभी लॉगिन नहीं करना पड़ता। नीचे दिया स्टाफ लॉगिन केवल प्रबंधन और क्लाउड सिंक के लिए है।',
      refreshStatusCta: 'स्थिति रीफ्रेश करें',
      refreshingLabel: 'रीफ्रेश हो रहा है...',
      backendCardTitle: 'स्थानीय FastAPI बैकएंड',
      localDbCardTitle: 'स्थानीय SQLite डेटाबेस',
      cloudCardTitle: 'Supabase क्लाउड',
      syncQueueCardTitle: 'सिंक कतार',
      statusConnected: 'कनेक्टेड',
      statusUnavailable: 'अनुपलब्ध',
      statusNotConfigured: 'कॉन्फ़िगर नहीं है',
      pendingSyncLabel: 'लंबित सिंक',
      failedSyncLabel: 'विफल / पुनः प्रयास',
      syncedCountLabel: 'सिंक हो गया',
      lastSyncLabel: 'अंतिम सफल सिंक',
      neverSyncedLabel: 'अभी तक सिंक नहीं हुआ',
      staffAuthTitle: 'स्टाफ साइन-इन (एडमिन / स्वास्थ्य कार्यकर्ता / डॉक्टर)',
      staffAuthSubtitle:
        'सुविधा मेट्रिक्स देखने और क्लाउड सिंक चलाने के लिए अपने Supabase स्टाफ खाते से साइन इन करें।',
      emailLabel: 'स्टाफ ईमेल',
      passwordLabel: 'पासवर्ड',
      showPasswordLabel: 'पासवर्ड दिखाएँ',
      hidePasswordLabel: 'पासवर्ड छिपाएँ',
      signInCta: 'स्टाफ के रूप में साइन इन करें',
      signingInLabel: 'साइन इन हो रहा है...',
      signOutCta: 'लॉग आउट',
      signedInAsLabel: 'साइन इन:',
      facilityLabel: 'सुविधा क्षेत्र',
      globalScopeLabel: 'सभी सुविधाएँ (वैश्विक एडमिन)',
      roles: {
        admin: 'प्रशासक (Admin)',
        healthcare_worker: 'स्वास्थ्य कार्यकर्ता',
        doctor: 'डॉक्टर',
      },
      syncNowCta: 'लंबित रिकॉर्ड अभी सिंक करें',
      syncingNowLabel: 'सिंक हो रहा है...',
      doctorSyncNotice:
        'डॉक्टर यहाँ स्थिति देख सकते हैं। केवल स्वास्थ्य कार्यकर्ता या प्रशासक ही क्लाउड सिंक चला सकते हैं।',
      totalPatientsLabel: 'दायरे में स्थानीय रोगी',
      auditLogsTitle: 'हालिया ऑडिट लॉग',
      auditActionCol: 'क्रिया',
      auditRoleCol: 'भूमिका',
      auditResourceCol: 'संसाधन',
      auditTimeCol: 'समय (UTC)',
      noAuditLogsLabel: 'अभी तक कोई ऑडिट घटना दर्ज नहीं है।',
      sessionExpiredError: 'आपका स्टाफ सत्र समाप्त हो गया है या अमान्य है। कृपया पुनः साइन इन करें।',
      invalidCredentialsError: 'अमान्य स्टाफ ईमेल या पासवर्ड।',
      cloudAuthUnavailableError:
        'स्टाफ प्रमाणीकरण के लिए बैकएंड पर Supabase क्लाउड क्रेडेंशियल कॉन्फ़िगर होना आवश्यक है।',
      validationCredentialsError: 'कृपया मान्य स्टाफ ईमेल और कम से कम 6 अक्षरों का पासवर्ड दर्ज करें।',
    },
    vitalMonitoring: {
      title: 'शारीरिक माप निगरानी (Vitals)',
      subtitle: 'सॉफ्टवेयर सिमुलेशन इंजन का उपयोग करके हृदय गति, SpO2 और शरीर का तापमान देखें।',
      noPatientTitle: 'पहले रोगी चुनें या पंजीकरण करें',
      noPatientBody:
        'शारीरिक जांच शुरू करने से पहले कृपया रोगी पंजीकरण या पुराना रोगी खोज पूरा करें।',
      goToRegistrationCta: 'रोगी पंजीकरण पर जाएँ',
      activePatientLabel: 'सक्रिय रोगी',
      simulationBannerTitle: 'सिमुलेशन मोड — यह वास्तविक रोगी माप नहीं हैं',
      simulationBannerBody:
        'इस स्क्रीन पर दिखाए गए मान विकास और परीक्षण के लिए सॉफ्टवेयर सेंसर सिमुलेटर द्वारा बनाए गए हैं। चिकित्सा निर्णयों के लिए इनका उपयोग न करें।',
      deviceStatusTitle: 'सेंसर और डिवाइस स्थिति',
      providerLabel: 'प्रदाता',
      providerSimulated: 'सॉफ्टवेयर सिमुलेटर',
      providerEsp32: 'ESP32 USB सीरियल',
      deviceIdLabel: 'डिवाइस आईडी',
      connectionLabel: 'कनेक्शन',
      connectionStates: {
        connected: 'कनेक्टेड',
        disconnected: 'डिस्कनेक्टेड',
        paused: 'रोका गया',
      },
      sensorsHeading: 'सेंसर मॉड्यूल',
      sensorNames: {
        max30102: 'MAX30102 (हृदय गति और SpO2)',
        ds18b20: 'DS18B20 (शरीर तापमान)',
        blood_pressure: 'रक्तचाप मॉनिटर (BP)',
        emergency_button: 'आपातकालीन पुश बटन',
      },
      sensorStates: {
        available: 'उपलब्ध',
        unavailable: 'अनुपलब्ध',
        poor_signal: 'कमज़ोर सिग्नल',
        not_integrated: 'एकीकृत नहीं',
      },
      controlsTitle: 'निगरानी नियंत्रण',
      scenarioLabel: 'सिमुलेशन परिदृश्य',
      scenarios: {
        normal: 'सामान्य संभावित वाइटल्स',
        poor_signal: 'कमज़ोर सेंसर सिग्नल',
        sensor_unavailable: 'सेंसर अनुपलब्ध',
        disconnected: 'डिस्कनेक्टेड डिवाइस',
      },
      startMonitoringCta: 'सिमुलेटेड निगरानी शुरू करें',
      stopMonitoringCta: 'निगरानी रोकें',
      startingLabel: 'शुरू हो रहा है...',
      stoppingLabel: 'रोका जा रहा है...',
      streamStatusLabel: 'डेटा स्ट्रीम',
      streamLive: 'लाइव WebSocket स्ट्रीम सक्रिय',
      streamFallback: 'WebSocket डिस्कनेक्टेड — REST फ़ॉलबैक सक्रिय',
      streamIdle: 'निगरानी रुकी हुई है',
      signalQualityLabel: 'सिग्नल गुणवत्ता',
      signalStates: {
        good: 'अच्छा',
        fair: 'ठीक',
        poor: 'कमज़ोर',
        unavailable: 'अनुपलब्ध',
      },
      lastMeasuredLabel: 'अंतिम माप',
      noMeasurementYet: 'इस सत्र में अभी तक कोई माप दर्ज नहीं हुआ है।',
      cards: {
        heartRateTitle: 'हृदय गति',
        heartRateHint: 'पल्स दर (MAX30102 सिमुलेटर)',
        spo2Title: 'रक्त ऑक्सीजन (SpO2)',
        spo2Hint: 'ऑक्सीजन संतृप्ति (MAX30102 सिमुलेटर)',
        temperatureTitle: 'शरीर का तापमान',
        temperatureHint: 'तापमान (DS18B20 सिमुलेटर)',
        bpTitle: 'रक्तचाप (BP)',
        bpUnavailableText: 'उपलब्ध नहीं',
        bpHint: 'BP हार्डवेयर अभी जुड़ा नहीं है। नकली BP मान कभी नहीं बनाए जाते।',
      },
      metricStatuses: {
        valid: 'मान्य',
        unavailable: 'अनुपलब्ध',
        poor_signal: 'कमज़ोर सिग्नल',
        error: 'त्रुटि',
        not_available: 'उपलब्ध नहीं',
      },
      simulatedBadge: 'सिमुलेटेड',
      historyTitle: 'हाल के माप',
      historyEmpty: 'SQLite में माप सहेजने के लिए सिमुलेटेड निगरानी शुरू करें।',
      historyCols: {
        time: 'माप का समय',
        heartRate: 'हृदय गति',
        spo2: 'SpO2',
        temperature: 'तापमान',
        bloodPressure: 'रक्तचाप',
        quality: 'गुणवत्ता',
        source: 'स्रोत',
      },
      emergencySectionTitle: 'आपातकालीन पुश बटन (सिमुलेटेड)',
      emergencySectionDesc:
        'इस स्टेशन पर आपातकालीन बटन घटना का परीक्षण करें। यह केवल स्थानीय SQLite में दर्ज होता है।',
      emergencyTriggerCta: 'सिमुलेटेड आपातकाल ट्रिगर करें',
      emergencyTriggeringLabel: 'अलर्ट दर्ज हो रहा है...',
      emergencyRecordedTitle: 'सिमुलेटेड आपातकालीन घटना दर्ज',
      emergencyNoticeNoExternalDispatch:
        'आपातकालीन सेवाओं से संपर्क नहीं किया गया है। यह केवल एक स्थानीय सॉफ्टवेयर सिमुलेशन घटना है।',
      emergencyTimestampLabel: 'समय',
      emergencyAcknowledgeLocalCta: 'अलर्ट सूचना स्वीकार करें',
      emergencyLocalAckDone: 'स्टेशन स्क्रीन पर अलर्ट स्वीकार किया गया।',
      backendUnavailableError:
        'स्थानीय FastAPI सर्वर उपलब्ध नहीं है। बैकएंड शुरू करें और पुनः प्रयास करें।',
      loadHistoryError: 'माप इतिहास लोड नहीं किया जा सका।',
    },
    symptomAssessment: {
      noPatientTitle: 'पहले रोगी चुनें या पंजीकरण करें',
      noPatientBody:
        'लक्षण जांच शुरू करने से पहले कृपया रोगी पंजीकरण या पुराना रोगी खोज पूरा करें।',
      goToRegistrationCta: 'रोगी पंजीकरण पर जाएँ',
      activePatientLabel: 'सक्रिय रोगी',
      progressLabel: 'जांच प्रगति',
      stepOfLabel: 'चरण',
      backCta: 'पीछे',
      continueCta: 'आगे बढ़ें',
      editCta: 'बदलें',
      submitCta: 'लक्षण जानकारी जमा करें',
      submittingLabel: 'प्रारंभिक सारांश तैयार हो रहा है...',
      startNewCta: 'नई जांच शुरू करें',
      goToVitalsCta: 'वाइटल्स स्क्रीन खोलें',
      offlineBannerTitle: 'ऑफ़लाइन जांच मोड सक्रिय',
      offlineBannerBody:
        'इंटरनेट उपलब्ध नहीं होने पर भी आपके उत्तर स्थानीय नियमों से जांचे जाते हैं और बिना बाहरी AI के SQLite में सहेजे जाते हैं।',
      preliminaryDisclaimer:
        'यह केवल प्रारंभिक जांच का सारांश है, चिकित्सकीय निदान नहीं। चिकित्सकीय सलाह के लिए कृपया किसी योग्य डॉक्टर या स्वास्थ्य विशेषज्ञ से परामर्श लें।',
      demonstrationNotice:
        'सॉफ्टवेयर प्रदर्शन नियम सेट (NOT_CLINICALLY_VALIDATED)। वास्तविक उपयोग से पहले चिकित्सकीय स्वीकृति आवश्यक है।',
      voiceReadyNote:
        'कन्नड़, अंग्रेज़ी और हिंदी में आवाज़ सहायता माइलस्टोन 7 में जोड़ी जाएगी; अभी आप विकल्प चुनकर और टाइप करके आगे बढ़ सकते हैं।',
      steps: {
        introTitle: 'आइए समझें कि आप कैसा महसूस कर रहे हैं।',
        introBody:
          'आप अपनी तकलीफ़, समय और अन्य संकेतों से जुड़े कुछ आसान सवालों के जवाब देंगे। किसी लॉगिन की आवश्यकता नहीं है।',
        introStartCta: 'सवाल शुरू करें',
        symptomsTitle: 'आज आपको क्या समस्या हो रही है?',
        symptomsHint: 'अपनी परेशानी से मेल खाने वाले एक या अधिक विकल्प चुनें।',
        symptomsCoverageNote:
          'ध्यान दें: यह सरल सूची केवल प्रारंभिक जांच में मदद के लिए है और सभी संभावित रोगों को कवर नहीं करती।',
        freeTextLabel: 'अपने शब्दों में अतिरिक्त विवरण (वैकल्पिक)',
        freeTextHint: 'चाहें तो अपनी तकलीफ़ के बारे में संक्षेप में लिखें।',
        durationTitle: 'आपको यह समस्या कब से है?',
        durationHint: 'सबसे उपयुक्त समय चुनें।',
        severityTitle: 'यह समस्या कितनी गंभीर लग रही है?',
        severityHint: 'जो विकल्प सबसे सही लगे उसे चुनें।',
        severitySafetyNote:
          'केवल गंभीरता के आधार पर सुरक्षा तय नहीं की जाती; अन्य चेतावनी संकेतों की भी जांच की जाती है।',
        progressionTitle: 'समस्या कैसे बदल रही है?',
        progressionHint: 'बताएं कि लक्षण सुधर रहे हैं, वैसे ही हैं, या बढ़ रहे हैं।',
        additionalTitle: 'कृपया इन ज़रूरी चेतावनी सवालों के जवाब दें।',
        additionalHint:
          '"नहीं" कहने का मतलब यह नहीं है कि कोई अन्य स्वास्थ्य जोखिम नहीं है।',
        additionalNonAssumptionNote:
          'यदि आप सुनिश्चित नहीं हैं, तो "सुनिश्चित नहीं" चुनें।',
        reviewTitle: 'अपने उत्तरों की समीक्षा करें',
        reviewHint: 'जमा करने से पहले अपने जवाब जांचें। आप किसी भी हिस्से को बदलने के लिए पीछे जा सकते हैं।',
        resultTitle: 'प्रारंभिक जांच सारांश',
        resultSubtitle: 'आपके और स्वास्थ्य कर्मी के लिए व्यवस्थित जांच विवरण।',
      },
      categories: {
        fever: 'बुखार या शरीर गरम लगना',
        cough: 'खांसी',
        difficulty_breathing: 'सांस लेने में कठिनाई',
        headache: 'सिरदर्द',
        chest_discomfort: 'सीने में बेचैनी या दर्द',
        stomach_pain: 'पेट दर्द',
        vomiting: 'उल्टी',
        dizziness: 'चक्कर आना',
        weakness: 'कमज़ोरी या थकान',
        body_pain: 'शरीर में दर्द',
        other: 'अन्य',
      },
      durations: {
        today: 'आज ही शुरू हुआ',
        '1_2_days': '1–2 दिन',
        '3_7_days': '3–7 दिन',
        more_than_week: 'एक सप्ताह से अधिक',
        more_than_month: 'एक महीने से अधिक',
        not_sure: 'सुनिश्चित नहीं',
      },
      severities: {
        mild: 'हल्का',
        moderate: 'मध्यम',
        severe: 'गंभीर',
        very_severe: 'बहुत गंभीर',
        not_sure: 'सुनिश्चित नहीं',
      },
      progressions: {
        getting_better: 'सुधार हो रहा है',
        staying_same: 'पहले जैसा ही है',
        getting_worse: 'बिगड़ रहा है',
        comes_and_goes: 'आता-जाता रहता है',
        not_sure: 'सुनिश्चित नहीं',
      },
      followUps: {
        has_difficulty_breathing: 'क्या सांस लेने में कठिनाई है?',
        has_chest_discomfort: 'क्या सीने में बेचैनी या दर्द है?',
        lost_consciousness: 'क्या आप बेहोश हुए हैं या चेतना खोई है?',
        repeated_vomiting: 'क्या बार-बार उल्टी हो रही है?',
        severe_weakness: 'क्या अत्यधिक कमज़ोरी महसूस हो रही है?',
      },
      followUpAnswers: {
        yes: 'हाँ',
        no: 'नहीं',
        not_sure: 'सुनिश्चित नहीं',
      },
      validation: {
        selectSymptomRequired: 'आगे बढ़ने के लिए कृपया कम से कम एक लक्षण चुनें।',
        selectDurationRequired: 'कृपया बताएं कि समस्या कब से है।',
        selectSeverityRequired: 'कृपया गंभीरता का स्तर चुनें।',
        selectProgressionRequired: 'कृपया बताएं कि लक्षण कैसे बदल रहे हैं।',
        backendUnavailable: 'स्थानीय बैकएंड सर्वर पर जानकारी जमा नहीं हो सकी।',
      },
      riskLabels: {
        emergency_attention: 'तत्काल आपातकालीन ध्यान अनुशंसित',
        urgent_medical_review: 'शीघ्र चिकित्सकीय समीक्षा अनुशंसित',
        routine_medical_review: 'सामान्य चिकित्सकीय समीक्षा अनुशंसित',
        insufficient_information: 'अपर्याप्त जानकारी — प्रत्यक्ष जांच आवश्यक',
      },
      emergencyWarningTitle: 'तत्काल सहायता प्राप्त करें',
      emergencyWarningBody:
        'कृपया तुरंत किसी योग्य डॉक्टर या स्थानीय आपातकालीन सेवा से प्रत्यक्ष सहायता लें। ध्यान दें: इस कियोस्क ने आपातकालीन सेवाओं को स्वचालित रूप से कॉल नहीं किया है।',
      aiStatusTitle: 'लक्षण पाठ प्रोसेसिंग स्थिति',
      aiStatuses: {
        not_requested: 'स्थानीय नियमों से जांच पूरी हुई (Gemini की आवश्यकता नहीं)।',
        offline_skipped: 'ऑफ़लाइन में स्थानीय रूप से पूरा हुआ (Gemini छोड़ दिया गया)।',
        api_key_missing: 'स्थानीय नियमों के साथ पूरा हुआ (Gemini API कुंजी सेट नहीं है)।',
        completed: 'Gemini ने विवरण सारांश में मदद की; अंतिम श्रेणी स्थानीय सुरक्षा नियमों ने तय की।',
        timeout: 'Gemini का समय समाप्त हुआ; स्थानीय सुरक्षा नियमों से सुरक्षित जांच पूरी हुई।',
        unavailable: 'Gemini अनुपलब्ध रहा; स्थानीय सुरक्षा नियमों से जांच पूरी हुई।',
        rate_limited: 'Gemini सीमा पूरी हुई; स्थानीय सुरक्षा नियमों से जांच पूरी हुई।',
        auth_failed: 'Gemini प्रमाणीकरण विफल रहा; स्थानीय सुरक्षा नियमों से जांच पूरी हुई।',
        invalid_output: 'अमान्य Gemini उत्तर अस्वीकार किया गया; स्थानीय सुरक्षा नियमों से जांच पूरी हुई।',
      },
      aiSummaryHeading: 'AI द्वारा निकाला गया विवरण सारांश (निदान नहीं)',
      aiMissingInfoHeading: 'स्वास्थ्य कर्मी के लिए अस्पष्ट बिंदु',
      resultSections: {
        reportedSymptoms: 'बताए गए लक्षण',
        freeTextNote: 'रोगी का विवरण',
        duration: 'अवधि',
        severity: 'गंभीरता',
        progression: 'लक्षणों में बदलाव',
        followUpSigns: 'चेतावनी संकेत जांच',
        vitalsContext: 'वाइटल्स माप संदर्भ',
        vitalsUnavailable: 'Vital measurements are not available. (वाइटल्स माप उपलब्ध नहीं हैं।)',
        vitalsSimulatedWarning: 'Demonstration data — not real patient measurements. (प्रदर्शन डेटा — वास्तविक रोगी माप नहीं।)',
        vitalsTimestamp: 'माप का समय',
        vitalsSource: 'स्रोत',
        recommendedNextStep: 'सुझाया गया अगला कदम',
        triggeredRules: 'सक्रिय सुरक्षा नियम एवं शासन',
        limitations: 'महत्वपूर्ण सीमाएँ',
        assessedAt: 'जांच का समय',
        modeOffline: 'ऑफ़लाइन पूरा हुआ (SQLite)',
        modeOnline: 'स्टेशन कनेक्टेड मोड',
        geminiUsedYes: 'Gemini उपयोग: हाँ (केवल विवरण संग्रह)',
        geminiUsedNo: 'Gemini उपयोग: नहीं',
        reviewStatusLabel: 'स्वास्थ्य कर्मी समीक्षा स्थिति',
      },
      reviewStatuses: {
        pending_review: 'समीक्षा लंबित',
        reviewed: 'समीक्षित',
        referred: 'रेफर किया गया',
        follow_up_required: 'फॉलो-अप आवश्यक',
      },
      staffReview: {
        sectionTitle: 'प्रारंभिक लक्षण जांच (स्टाफ समीक्षा)',
        sectionSubtitle: 'सुविधा-स्तरीय समीक्षा कतार। केवल लॉग-इन स्टाफ के लिए।',
        emptyList: 'इस केंद्र के लिए अभी कोई लक्षण जांच दर्ज नहीं है।',
        refreshCta: 'जांच सूची रीफ्रेश करें',
        noteLabel: 'पेशेवर समीक्षा टिप्पणी',
        statusLabel: 'समीक्षा स्थिति',
        saveReviewCta: 'समीक्षा सहेजें',
        savingReviewLabel: 'सहेजा जा रहा है...',
        savedNotice: 'समीक्षा स्थिति और टिप्पणी सहेजी गई।',
        ruleIdsLabel: 'नियम आईडी',
        reviewedByLabel: 'समीक्षक स्टाफ आईडी',
      },
    },
    voiceAssistant: {
      panelTitle: 'बहुभाषी आवाज़ सहायक',
      panelSubtitle:
        'सवाल सुनें या बोलकर जवाब दें, फिर सहेजने से पहले पुष्टि या सुधार करें। स्पर्श और टाइपिंग हमेशा उपलब्ध हैं।',
      localeBadgePrefix: 'आवाज़ भाषा',
      languageSelectorLabel: 'आवाज़ की भाषा',
      languageReadyLabel: 'ब्राउज़र आवाज़ उपलब्ध है',
      languageNoVoiceLabel: 'इस भाषा के लिए ब्राउज़र में आवाज़ नहीं है; स्क्रीन पर लिखा पढ़ें',
      safetyRuleNotice:
        'केवल आपके द्वारा पुष्टि किए गए जवाब नीचे भरे जाते हैं। जोखिम जांच हमेशा स्थानीय नियमों से होती है।',
      consentTitle: 'आवाज़ और माइक्रोफ़ोन गोपनीयता सहमति',
      consentBody:
        'ऑनलाइन होने पर आपका ब्राउज़र आवाज़ पहचानने के लिए ऑडियो को बाहरी सेवा पर भेज सकता है। आरोग्यपॉड न तो ऑडियो सेव करता है और न ही आपका नाम, फ़ोन या रोगी कोड भेजता है।',
      consentAllowCta: 'आवाज़ सहायक की अनुमति दें',
      consentDeclineCta: 'अस्वीकार करें — मैनुअल उपयोग करें',
      consentGrantedStatus: 'इस सत्र के लिए आवाज़ अनुमति दी गई।',
      consentDeclinedStatus: 'बाहरी आवाज़ पहचान अस्वीकार की गई। नीचे बटन या टाइपिंग से उत्तर दें।',
      listenInstructionCta: 'सवाल सुनें',
      repeatInstructionCta: 'दोहराएँ',
      stopSpeakingCta: 'आवाज़ रोकें',
      startListeningCta: 'बोलकर जवाब दें',
      stopListeningCta: 'सुनना रोकें',
      cancelListeningCta: 'रद्द करें',
      switchManualCta: 'मैनुअल इनपुट पर जाएँ',
      listeningLabel: 'सुन रहे हैं — कृपया स्पष्ट बोलें...',
      speakingLabel: 'निर्देश बोलकर पढ़े जा रहे हैं...',
      idleLabel: 'आवाज़ सहायक तैयार है (वैकल्पिक)।',
      micPermissionLabel: 'माइक्रोफ़ोन अनुमति',
      permissionStates: {
        granted: 'अनुमति प्राप्त',
        denied: 'अस्वीकृत',
        prompt: 'ब्राउज़र अनुमति पूछेगा',
        unknown: 'ब्राउज़र द्वारा नियंत्रित',
      },
      recognizedHeading: 'सुनी गई बात (पुष्टि बाकी है)',
      editTextLabel: 'पुष्टि से पहले पहचाना गया टेक्स्ट सुधारें',
      suggestedMappingLabel: 'पहचानी गई आवाज़ के आधार पर विकल्प',
      readBackPrefix: 'आपने कहा:',
      readBackSuffix: 'सही होने पर पुष्टि करें दबाएँ, या फिर से बोलें या टेक्स्ट सुधारें।',
      ambiguousWarning:
        'आपका जवाब किसी एक विकल्प से स्पष्ट नहीं जुड़ सका। कृपया टेक्स्ट सुधारें, दोबारा बोलें या नीचे सीधे चुनें।',
      confirmCta: 'पुष्टि करें (Confirm)',
      tryAgainCta: 'फिर से कोशिश करें',
      editTextCta: 'टेक्स्ट सुधारें',
      confirmedNotice: 'पुष्टि किया गया उत्तर लागू हो गया है।',
      followUpTargetLabel: 'यह आवाज़ उत्तर किस चेतावनी सवाल के लिए है',
      errors: {
        UNSUPPORTED_BROWSER: 'इस ब्राउज़र में स्पीच पहचान उपलब्ध नहीं है। कृपया नीचे चुनें या टाइप करें।',
        PERMISSION_DENIED: 'माइक्रोफ़ोन अनुमति नहीं मिली। कृपया नीचे मैनुअल विकल्प चुनें।',
        NO_MICROPHONE: 'कोई माइक्रोफ़ोन नहीं मिला। आप स्पर्श या टाइपिंग से आगे बढ़ सकते हैं।',
        LANGUAGE_UNSUPPORTED: 'आपका ब्राउज़र इस भाषा के लिए आवाज़ पहचान समर्थित नहीं करता। कृपया मैनुअल चुनें।',
        NETWORK_ERROR: 'आवाज़ पहचान में नेटवर्क त्रुटि हुई। फिर कोशिश करें या मैनुअल चुनें।',
        OFFLINE_STT_UNAVAILABLE: 'ऑफ़लाइन मोड सक्रिय: ब्राउज़र आवाज़ पहचान ऑफ़लाइन उपलब्ध नहीं है। नीचे चुनें।',
        TIMEOUT: 'सुनने का समय समाप्त हो गया। फिर से बोलें या नीचे मैनुअल चुनें।',
        EMPTY_RESULT: 'कोई स्पष्ट शब्द नहीं सुना गया। फिर कोशिश करें या मैनुअल लिखें।',
        USER_CANCELLED: 'सुनना रद्द किया गया।',
        TTS_UNAVAILABLE: 'इस ब्राउज़र में बोलकर पढ़ना उपलब्ध नहीं है। स्क्रीन पर लिखे निर्देश पढ़ें।',
        TTS_VOICE_UNAVAILABLE: 'इस भाषा के लिए डिवाइस पर आवाज़ उपलब्ध नहीं है। दूसरी भाषा नहीं चलाई गई।',
        AUTOPLAY_BLOCKED: 'ब्राउज़र ने स्वतः आवाज़ रोक दी है। कृपया "रोबोट की आवाज़ चालू करें" दबाएँ।',
        RECOGNITION_FAILED: 'आवाज़ इनपुट नहीं हो सका। कृपया मैनुअल इनपुट का उपयोग करें।',
      },
      stepSpokenPrompts: {
        intro: 'नमस्ते। हम आपसे आपकी तकलीफ़ के बारे में आसान सवाल पूछेंगे। शुरू करने के लिए बटन दबाएँ।',
        symptoms: 'आज आपको क्या समस्या है? जैसे बुखार, खांसी, सिरदर्द, पेट दर्द या सांस की तकलीफ़।',
        duration: 'यह समस्या कब से है? बोलें आज, एक-दो दिन, तीन-सात दिन, एक हफ्ते से ज़्यादा या सुनिश्चित नहीं।',
        severity: 'समस्या कितनी गंभीर है? बोलें हल्का, मध्यम, गंभीर, बहुत गंभीर या सुनिश्चित नहीं।',
        progression: 'समस्या कैसे बदल रही है? बोलें सुधार हो रहा है, पहले जैसा, बिगड़ रहा है या सुनिश्चित नहीं।',
        additional: 'कृपया चुने गए चेतावनी सवाल का जवाब हाँ, नहीं या सुनिश्चित नहीं में दें।',
      },
    },
    screeningReport: {
      screenTitle: 'डिजिटल स्वास्थ्य जांच रिपोर्ट',
      screenSubtitle: 'आपकी विज़िट, शारीरिक माप और लक्षण जांच का व्यवस्थित प्रारंभिक विवरण।',
      noPatientTitle: 'पहले रोगी चुनें या पंजीकरण करें',
      noPatientBody:
        'जांच रिपोर्ट देखने से पहले कृपया रोगी पंजीकरण या पुराना रोगी खोज पूरा करें।',
      goToRegistrationCta: 'रोगी पंजीकरण पर जाएँ',
      incompleteSessionTitle: 'जांच सत्र अधूरा है',
      incompleteSessionBody:
        'कृपया पहले लक्षण जांच चरण पूरा करें। अधूरे सत्रों की भ्रामक रिपोर्ट नहीं बनाई जाती।',
      goToSymptomsCta: 'लक्षण जांच पूरी करें',
      generateReportCta: 'जांच रिपोर्ट तैयार करें',
      generatingLabel: 'जांच रिपोर्ट तैयार हो रही है...',
      refreshReportCta: 'स्थिति रीफ्रेश करें',
      printReportCta: 'प्रिंट / A4 PDF सहेजें',
      downloadJsonCta: 'JSON डाउनलोड करें',
      downloadHtmlCta: 'प्रिंट योग्य HTML डाउनलोड करें',
      backToDashboardCta: 'रोगी होम पर जाएँ',
      backendError: 'स्थानीय स्टेशन सर्वर से रिपोर्ट तैयार या लोड नहीं हो सकी।',
      reportCodeLabel: 'रिपोर्ट कोड',
      generatedAtLabel: 'तैयार समय',
      syncStatusLabel: 'क्लाउड सिंक',
      syncStatuses: {
        pending: 'स्थानीय रूप से सहेजा गया (सिंक बाकी)',
        synced: 'क्लाउड से सिंक हो गया',
      },
      reportStatuses: {
        completed: 'जांच पूर्ण',
        completed_partial_vitals: 'पूर्ण (आंशिक / बिना वाइटल्स)',
      },
      partialVitalsNotice:
        'इस सत्र में कुछ या सभी शारीरिक माप उपलब्ध नहीं थे; बिना नकली मान बनाए केवल वास्तविक स्थिति दिखाई गई है।',
      disclaimerTitle: 'महत्वपूर्ण जांच सूचना',
      medicalDisclaimer:
        'यह रिपोर्ट केवल प्रारंभिक स्वास्थ्य जांच की जानकारी देती है। यह चिकित्सकीय निदान नहीं है और न ही किसी योग्य डॉक्टर की सलाह का विकल्प है।',
      sections: {
        patientTitle: 'A. रोगी की जानकारी',
        patientName: 'पूरा नाम',
        patientCode: 'रोगी कोड',
        age: 'आयु',
        gender: 'लिंग',
        village: 'गाँव / स्थान',
        preferredLanguage: 'चुनी गई भाषा',
        screeningDate: 'जांच दिनांक',
        screeningTime: 'जांच समय',
        vitalsTitle: 'B. शारीरिक माप (वाइटल्स)',
        metricCol: 'माप',
        valueCol: 'मान',
        classificationCol: 'स्रोत स्थिति',
        sourceCol: 'उपकरण / स्रोत',
        timestampCol: 'माप का समय',
        bpLabel: 'रक्तचाप (BP)',
        symptomsTitle: 'C. लक्षण आकलन सारांश',
        selectedSymptoms: 'बताए गए लक्षण',
        freeText: 'रोगी का विवरण',
        voiceConfirmedLabel: 'पुष्टि की गई आवाज़ प्रविष्टि',
        voiceYes: 'हाँ (रोगी द्वारा पुष्टि)',
        voiceNo: 'नहीं (स्पर्श / टाइपिंग)',
        assessmentTime: 'आकलन समय',
        preliminaryTitle: 'D. प्रारंभिक जांच परिणाम',
        classificationLabel: 'प्रारंभिक वर्गीकरण',
        validationStatusLabel: 'नियम सत्यापन स्थिति',
        recommendedNextStep: 'सुझाया गया अगला कदम',
        ruleIdsLabel: 'सक्रिय नियम',
        limitationsLabel: 'जांच की सीमाएँ',
        reviewTitle: 'E. स्वास्थ्य कर्मी समीक्षा',
        unreviewedNotice: 'अभी तक किसी योग्य स्वास्थ्य विशेषज्ञ द्वारा समीक्षा नहीं की गई है।',
        reviewedByLabel: 'समीक्षक',
        reviewedAtLabel: 'समीक्षा समय',
        commentsLabel: 'स्टाफ टिप्पणी',
        followUpLabel: 'फॉलो-अप सलाह',
      },
      classifications: {
        REAL: 'REAL (वास्तविक सेंसर)',
        SIMULATED: 'SIMULATED (सॉफ्टवेयर प्रदर्शन)',
        UNAVAILABLE: 'UNAVAILABLE (उपलब्ध नहीं)',
        INVALID: 'INVALID (अमान्य माप)',
      },
    },
    healthRecord: {
      title: 'रोगी स्वास्थ्य रिकॉर्ड (स्टाफ दृश्य)',
      subtitle: 'आपके केंद्र से जुड़े कालानुक्रमिक रिपोर्ट, वाइटल्स माप, लक्षण आकलन और स्टाफ समीक्षाएँ।',
      selectPatientPrompt: 'पूरा स्वास्थ्य रिकॉर्ड देखने के लिए नीचे दी गई रिपोर्ट चुनें या रोगी UUID दर्ज करें।',
      searchPlaceholder: 'रोगी UUID दर्ज करें',
      loadRecordCta: 'स्वास्थ्य रिकॉर्ड खोलें',
      loadingLabel: 'स्वास्थ्य रिकॉर्ड लोड हो रहा है...',
      emptyReports: 'इस केंद्र के लिए अभी कोई पूर्ण जांच रिपोर्ट दर्ज नहीं है।',
      emptyVitals: 'इस रोगी के लिए कोई वाइटल्स माप दर्ज नहीं है।',
      emptyAssessments: 'इस रोगी के लिए कोई लक्षण आकलन दर्ज नहीं है।',
      reportsHeading: 'पिछली जांच रिपोर्ट',
      vitalsHeading: 'ऐतिहासिक वाइटल्स माप',
      assessmentsHeading: 'पिछले लक्षण आकलन',
      openReportCta: 'रिपोर्ट देखें',
      reviewFormTitle: 'स्वास्थ्य कर्मी / डॉक्टर समीक्षा दर्ज करें',
      reviewStatusLabel: 'समीक्षा स्थिति',
      reviewNoteLabel: 'स्टाफ टिप्पणी',
      followUpLabel: 'फॉलो-अप सलाह',
      saveReviewCta: 'रिपोर्ट समीक्षा सहेजें',
      savingReviewLabel: 'सहेजा जा रहा है...',
      reviewSavedNotice: 'रिपोर्ट समीक्षा सहेजी गई और सिंक के लिए कतारबद्ध की गई।',
      loadError: 'केंद्र की रिपोर्ट या स्वास्थ्य रिकॉर्ड लोड नहीं हो सका।',
      patientCodeFilterLabel: 'रोगी',
    },
    voiceKiosk: {
      robotName: 'आरोग्य मित्र',
      staffAccessCta: 'स्टाफ कंसोल',
      manualFallbackViewCta: 'मैनुअल फ़ॉर्म पर जाएँ',
      returnToAssistantCta: 'रोबोट सहायक पर लौटें',
      startVoiceSessionCta: 'आवाज़ से जांच शुरू करें',
      tapToSpeakCta: 'बोलने के लिए दबाएँ',
      stopListeningCta: 'सुनना बंद करें',
      repeatPromptCta: 'दोबारा सुनें',
      confirmAnswerCta: 'पुष्टि करें',
      tryAgainCta: 'फिर कोशिश करें',
      editTextCta: 'टेक्स्ट सुधारें',
      typeInsteadCta: 'इसके बजाय लिखें',
      skipOptionalCta: 'छोड़ें (वैकल्पिक)',
      yesCta: 'हाँ',
      noCta: 'नहीं',
      notSureCta: 'पक्का नहीं',
      newVisitCta: 'पहली बार आए हैं (नए रोगी)',
      returningVisitCta: 'पहले आ चुके हैं',
      continueToAssessmentCta: 'जांच रिपोर्ट तैयार करें',
      finishSessionCta: 'समाप्त करें और स्क्रीन साफ़ करें',
      stillTherePrompt: 'क्या आप अभी भी यहाँ हैं? आगे बढ़ने या सत्र समाप्त करने के लिए नीचे दबाएँ।',
      stayHereCta: 'हाँ, जांच जारी रखें',
      endSessionNowCta: 'सत्र समाप्त करें',
      textSizeLargeCta: 'बड़े अक्षर',
      highContrastCta: 'हाई कंट्रास्ट',
      muteAudioCta: 'आवाज़ बंद करें',
      unmuteAudioCta: 'आवाज़ चालू करें',
      enableAudioRecoveryCta: 'रोबोट की आवाज़ चालू करने के लिए दबाएँ',
      audioAutoplayNotice: 'ब्राउज़र ने स्वतः आवाज़ रोक दी है। कृपया "रोबोट की आवाज़ चालू करें" दबाएँ।',
      cameraPresenceLabel: 'कैमरा उपस्थिति',
      cameraStates: {
        active: 'स्थानीय निगरानी सक्रिय',
        visitorPresent: 'आगंतुक उपस्थित हैं',
        paused: 'कैमरा रुका है (शुरू दबाएँ)',
        unavailable: 'कैमरा उपलब्ध नहीं (मैनुअल मोड)',
        denied: 'कैमरा अनुमति बंद है',
      },
      privacyCameraBadge: 'केवल स्थानीय उपस्थिति — कोई चेहरा पहचान या फोटो संग्रहण नहीं।',
      micReadyLabel: 'माइक्रोफ़ोन तैयार है',
      micListeningLabel: 'सुन रहा है... कृपया स्पष्ट बोलें',
      speakingLabel: 'रोबोट बोल रहा है...',
      voiceOutputUnavailableHint: 'इस ब्राउज़र में हिन्दी आवाज़ उपलब्ध नहीं है — कृपया स्क्रीन पर बड़े अक्षरों को पढ़ें।',
      robotStates: {
        IDLE: 'आगंतुक के लिए तैयार',
        VISITOR_DETECTED: 'आगंतुक का आगमन',
        GREETING: 'स्वागत कर रहा है',
        LANGUAGE_SELECTION: 'भाषा चुनें',
        LISTENING: 'सुन रहा है',
        PROCESSING: 'उत्तर समझ रहा है',
        SPEAKING: 'बोल रहा है',
        ASKING_QUESTION: 'आपके उत्तर की प्रतीक्षा',
        MEASUREMENT_GUIDANCE: 'सेंसर माप मार्गदर्शन',
        ASSESSMENT: 'जांच तैयार कर रहा है',
        RESULT_EXPLANATION: 'प्रारंभिक परिणाम समझा रहा है',
        ERROR: 'ध्यान आवश्यक है',
        SESSION_ENDING: 'सत्र सुरक्षित बंद हो रहा है',
      },
      stageProgressLabels: {
        welcome: 'स्वागत',
        language: 'भाषा',
        symptoms: 'लक्षण',
        detailsConsent: 'विवरण व सहमति',
        vitals: 'माप',
        report: 'रिपोर्ट',
      },
      prompts: {
        idle: 'नमस्ते! पास आएँ या शुरू करने के लिए "आवाज़ से जांच शुरू करें" दबाएँ।',
        greeting: 'नमस्ते! आरोग्यपॉड में आपका स्वागत है। मैं आरोग्य मित्र हूँ, आपका स्वास्थ्य जांच सहायक।',
        chooseLanguage: 'आप किस भाषा में बात करना चाहेंगे? कन्नड़, हिन्दी या अंग्रेज़ी?',
        askSymptoms: 'कृपया अपने शब्दों में बताएँ: आज आपको क्या स्वास्थ्य समस्या है?',
        confirmSymptomsTemplate: 'मैंने समझा: {summary}। क्या यह सही है?',
        patientMode: 'क्या यह आपकी पहली यात्रा है, या आप पहले आरोग्यपॉड आ चुके हैं?',
        returningLookup: 'कृपया अपना 10-अंकों का मोबाइल नंबर या रोगी कोड बताएँ।',
        askName: 'आपका पूरा नाम क्या है?',
        askAge: 'आपकी उम्र कितनी है (वर्षों में)?',
        askGender: 'कृपया अपना लिंग बताएँ: महिला, पुरुष या अन्य।',
        askVillage: 'आप किस गाँव या शहर से आए हैं?',
        askMobile: 'यदि आपके पास 10-अंकों का मोबाइल नंबर है तो बताएँ, वरना छोड़ें दबाएँ।',
        askConsent: 'क्या आप अपनी जांच जानकारी सुरक्षित रखने और अधिकृत स्वास्थ्य कर्मियों के साथ साझा करने की सहमति देते हैं?',
        vitalsGuidance:
          'कृपया नीचे दिए गए महत्वपूर्ण संकेत विवरण दर्ज करें (यदि नहीं मापा गया हो तो खाली छोड़ दें)।',
        generatingReport: 'धन्यवाद। आपकी प्रारंभिक जांच रिपोर्ट तैयार की जा रही है।',
        reportReady: 'आपकी जांच रिपोर्ट नीचे तैयार है। कृपया चेतावनी और अगले कदम देखें।',
        sessionEnding: 'आरोग्यपॉड आने के लिए धन्यवाद। आपका स्वास्थ्य अच्छा रहे!',
        confirmHeardPrefix: 'क्या आपका मतलब यह था:',
        unclearRetry: 'क्षमा करें, मैं स्पष्ट रूप से समझ नहीं पाया। कृपया फिर से बोलें या नीचे विकल्प चुनें।',
      },
      spokenReportIntro: '{name} का प्रारंभिक सारांश: श्रेणी है',
      spokenReportSimulatedNote: 'माप सॉफ्टवेयर सिमुलेशन से हैं, वास्तविक रोगी माप नहीं हैं',
      spokenReportRealNote: 'इस सत्र के सेंसर माप शामिल किए गए हैं',
      spokenReportUnavailableNote: 'इस सत्र में वाइटल सेंसर माप उपलब्ध नहीं थे',
      conversationLogTitle: 'बातचीत का विवरण',
      typePlaceholder: 'या यहाँ अपना उत्तर लिखें...',
      sendTypedCta: 'भेजें',
      consentConfirmCta: 'हाँ, मैं सहमत हूँ और रिकॉर्ड सहेजें',
    },
    staffSetup: {
      title: 'स्टाफ कियोस्क हार्डवेयर व आवाज़ सेटअप',
      subtitle: 'स्थानीय कैमरा उपस्थिति, ब्राउज़र ऑडियो सक्रियण, माइक्रोफ़ोन और भाषा-वार आवाज़ जांच प्रबंधित करें।',
      audioSectionTitle: '1. ब्राउज़र ऑडियो सक्रियण और स्पीकर टेस्ट',
      activateAudioCta: 'कियोस्क ऑडियो सक्रिय करें',
      audioActiveBadge: 'ऑडियो सक्रिय है',
      audioNotActivatedBadge: 'स्वत: स्वागत के लिए पहले सक्रिय करें',
      cameraSectionTitle: '2. स्थानीय कैमरा उपस्थिति सेंसर',
      enableCameraCta: 'स्थानीय कैमरा उपस्थिति चालू करें',
      disableCameraCta: 'कैमरा बंद करें',
      cameraPrivacyDisclosure: 'गोपनीयता: कैमरा केवल स्थानीय प्रकाश-गति का पता लगाता है। कोई चेहरा पहचान या फोटो सेव नहीं होता।',
      micTestCta: 'माइक्रोफ़ोन जांचें',
      micWorkingBadge: 'माइक्रोफ़ोन सत्यापित',
      speakerTestCta: 'आवाज़ जांचें',
      voiceAvailabilityTitle: '3. भाषा-वार आवाज़ और TTS उपलब्धता',
      voiceAvailableLabel: 'आवाज़ उपलब्ध',
      voiceMissingLabel: 'ब्राउज़र में आवाज़ पैक नहीं',
      resetSessionCta: 'रोगी सत्र रीसेट करें',
      sessionResetNotice: 'सक्रिय रोगी सत्र सुरक्षित रूप से साफ़ कर दिया गया है।',
      openClassicFallbackCta: 'क्लासिक फ़ॉर्म स्क्रीन खोलें (स्टाफ सहायता)',
    },
    careGuidance: {
      sectionTitle: 'डॉक्टर द्वारा अनुमोदित देखभाल मार्गदर्शन',
      noGuidanceNotice: 'अभी कोई डॉक्टर-अनुमोदित देखभाल निर्देश या दवा जुड़ी नहीं है।',
      doctorApprovedBadge: 'डॉक्टर द्वारा अनुमोदित',
      clinicianLabel: 'अनुमोदनकर्ता',
      recommendationLabel: 'अनुमोदित निर्देश',
      medicineLabel: 'निर्धारित दवा',
      dosageLabel: 'खुराक',
      durationLabel: 'अवधि',
      safetyVerifiedNote: 'डॉक्टर द्वारा एलर्जी और परहेज की समीक्षा पूरी हो चुकी है।',
      readOnlyPatientNotice: 'केवल पढ़ने के लिए। केवल अधिकृत डॉक्टर ही दवा अनुमोदित कर सकते हैं।',
      doctorFormTitle: 'डॉक्टर देखभाल मार्गदर्शन जोड़ें (केवल डॉक्टर)',
      allergyCheckedLabel: 'एलर्जी समीक्षा पूर्ण',
      contraindicationCheckedLabel: 'कंट्राइंडिकेशन समीक्षा पूर्ण',
      saveGuidanceCta: 'अनुमोदित करें और सहेजें',
      guidanceSavedNotice: 'डॉक्टर-अनुमोदित मार्गदर्शन रिकॉर्ड में सहेजा गया।',
      doctorOnlyNotice: 'केवल नियुक्त डॉक्टर ही दवा मार्गदर्शन जोड़ सकते हैं।',
    },
    blueprints: {
      consultation: {
        title: 'दूरस्थ डॉक्टर परामर्श',
        subtitle: 'इंटरनेट उपलब्ध होने पर डॉक्टर से परामर्श का अनुरोध करें।',
        milestoneTag: 'माइलस्टोन 9 में निर्धारित',
        plannedCapabilities: [
          'डॉक्टर की उपलब्धता स्थिति',
          'परामर्श अनुरोध और वीडियो सत्र',
          'ऑफ़लाइन होने पर स्पष्ट अनुपलब्ध स्थिति',
        ],
        offlineSupportNote: 'केवल ऑनलाइन सुविधा; ऑफ़लाइन होने पर स्पष्ट संदेश दिखता है।',
      },
    },
  },
};
