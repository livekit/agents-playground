import { AgentSession } from "@livekit/protocol";
import type { Timestamp } from "@bufbuild/protobuf";
import {
  LocalAudioTrack,
  LocalVideoTrack,
  TokenSourceConfigurable,
} from "livekit-client";

export type PlaygroundConnectProps = {
  accentColor: string;
  onConnectClicked: (
    tokenSource: TokenSourceConfigurable,
    shouldAutoConnect?: boolean,
  ) => void;
};

export type SessionProps = {
  roomName: string;
  identity: string;
  audioTrack?: LocalAudioTrack;
  videoTrack?: LocalVideoTrack;
  region?: string;
  turnServer?: RTCIceServer;
  forceRelay?: boolean;
};

export type TokenResult = {
  identity: string;
  accessToken: string;
};

export type AttributeItem = {
  id: string;
  key: string;
  value: string;
};

export type SessionEventType = NonNullable<
  AgentSession.AgentSessionEvent["event"]["case"]
>;

const EVENT_TYPE_LABELS: Record<SessionEventType, string> = {
  agentStateChanged: "agent state changed",
  userStateChanged: "user state changed",
  conversationItemAdded: "conversation item added",
  userInputTranscribed: "user input transcribed",
  functionToolsExecuted: "function tools executed",
  error: "error",
  overlappingSpeech: "overlapping speech",
  sessionUsageUpdated: "session usage updated",
  amdPrediction: "answering machine prediction",
  eotPrediction: "end of turn prediction",
  functionToolsStarted: "function tools started",
  debugMessage: "debug message",
  toolExecutionUpdated: "tool execution updated",
  agentFalseInterruption: "agent false interruption",
};

// Derive the filter options from the exhaustively typed label map so that
// new protocol event types cannot be added to the labels but omitted here.
export const ALL_SESSION_EVENT_TYPES = Object.keys(
  EVENT_TYPE_LABELS,
) as SessionEventType[];

export function timestampToSeconds(ts: Timestamp | undefined): number {
  if (!ts) return 0;
  return Number(ts.seconds) + ts.nanos / 1e9;
}

const AGENT_STATE_LABELS: Record<AgentSession.AgentState, string> = {
  [AgentSession.AgentState.AS_INITIALIZING]: "initializing",
  [AgentSession.AgentState.AS_IDLE]: "idle",
  [AgentSession.AgentState.AS_LISTENING]: "listening",
  [AgentSession.AgentState.AS_THINKING]: "thinking",
  [AgentSession.AgentState.AS_SPEAKING]: "speaking",
};

const USER_STATE_LABELS: Record<AgentSession.UserState, string> = {
  [AgentSession.UserState.US_SPEAKING]: "speaking",
  [AgentSession.UserState.US_LISTENING]: "listening",
  [AgentSession.UserState.US_AWAY]: "away",
};

export function agentStateLabel(state: AgentSession.AgentState): string {
  return AGENT_STATE_LABELS[state] ?? "unknown";
}

export function userStateLabel(state: AgentSession.UserState): string {
  return USER_STATE_LABELS[state] ?? "unknown";
}

export function eventTypeLabel(eventCase: SessionEventType): string {
  return EVENT_TYPE_LABELS[eventCase];
}
