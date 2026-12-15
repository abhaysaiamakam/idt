import React from 'react';
import { useKiosk } from '../../context/KioskContext';
import {
  PendingConfirmationDraft,
  RobotState,
} from '../../services/conversation/conversationTypes';
import { CameraConnectionStatus, VisitorPresenceState } from '../../services/camera/cameraTypes';
import { VoiceCapabilities } from '../../services/voice/voiceTypes';
import { RobotAvatar } from './RobotAvatar';
import { RobotSpeechBubble } from './RobotSpeechBubble';
import { AssistantStatus } from './AssistantStatus';

interface AarogyaRobotProps {
  robotState: RobotState;
  promptText: string;
  interimTranscript?: string;
  pendingConfirmation?: PendingConfirmationDraft | null;
  cameraStatus: CameraConnectionStatus;
  presenceState: VisitorPresenceState;
  voiceCapabilities: VoiceCapabilities;
  isListening: boolean;
  isSpeaking: boolean;
  largeText?: boolean;
  highContrast?: boolean;
}

export const AarogyaRobot: React.FC<AarogyaRobotProps> = ({
  robotState,
  promptText,
  interimTranscript,
  pendingConfirmation,
  cameraStatus,
  presenceState,
  voiceCapabilities,
  isListening,
  isSpeaking,
  largeText = false,
  highContrast = false,
}) => {
  const { t } = useKiosk();

  return (
    <section
      aria-label={t.voiceKiosk.robotName}
      className={`rounded-3xl border-2 p-5 shadow-sm transition-colors sm:p-6 ${
        highContrast
          ? 'border-slate-950 bg-slate-100'
          : 'border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-sky-50'
      }`}
    >
      <div className="grid items-center gap-5 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center lg:col-span-4">
          <RobotAvatar
            state={robotState}
            label={`${t.voiceKiosk.robotName}: ${t.voiceKiosk.robotStates[robotState]}`}
            size="lg"
          />
          {isListening && (
            <div
              aria-hidden="true"
              className="mt-3 flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1"
            >
              <span className="h-2.5 w-1 animate-pulse rounded-full bg-teal-600" />
              <span className="h-4 w-1 animate-pulse rounded-full bg-teal-700 [animation-delay:120ms]" />
              <span className="h-5 w-1 animate-pulse rounded-full bg-teal-800 [animation-delay:240ms]" />
              <span className="h-3.5 w-1 animate-pulse rounded-full bg-teal-700 [animation-delay:360ms]" />
              <span className="h-2.5 w-1 animate-pulse rounded-full bg-teal-600 [animation-delay:480ms]" />
            </div>
          )}
        </div>

        <div className="space-y-4 lg:col-span-8">
          <AssistantStatus
            robotState={robotState}
            cameraStatus={cameraStatus}
            presenceState={presenceState}
            voiceCapabilities={voiceCapabilities}
            isListening={isListening}
          />

          <RobotSpeechBubble
            promptText={promptText}
            interimTranscript={interimTranscript}
            pendingConfirmation={pendingConfirmation}
            largeText={largeText}
            highContrast={highContrast}
            isSpeaking={isSpeaking}
          />
        </div>
      </div>
    </section>
  );
};
