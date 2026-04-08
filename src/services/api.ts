import { MEDICAL_SYSTEM_PROMPT } from "../utils/systemPrompt";
import type { ConversationMessage, PrescriptionData } from "../types/chat";

const BACKEND = import.meta.env.VITE_BACKEND_URL ?? "http://127.0.0.1:8000";

export interface SendChatOptions {
  message: string;
  history: ConversationMessage[];
  speak_response?: boolean;
}

export interface ChatApiResponse {
  model: string;
  user_text: string;
  assistant_text: string;
  audio_url?: string | null;
  prescriptionData?: PrescriptionData | null;
}

function extractPrescription(text: string): {
  clean: string;
  data: PrescriptionData | null;
} {
  const match = text.match(
    /\[PRESCRIPTION_DATA\]([\s\S]*?)\[\/PRESCRIPTION_DATA\]/,
  );
  if (!match) return { clean: text, data: null };

  try {
    const data: PrescriptionData = JSON.parse(match[1].trim());
    const clean = text
      .replace(/\[PRESCRIPTION_DATA\][\s\S]*?\[\/PRESCRIPTION_DATA\]/, "")
      .trim();
    return { clean, data };
  } catch {
    return { clean: text, data: null };
  }
}

export async function sendChatMessage(
  opts: SendChatOptions,
): Promise<ChatApiResponse> {
  const res = await fetch(`${BACKEND}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: opts.message,
      history: opts.history,
      system_prompt: MEDICAL_SYSTEM_PROMPT,
      speak_response: opts.speak_response ?? false,
      temperature: 0.6,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || `Request failed: ${res.status}`);
  }

  const data = await res.json();
  const { clean, data: prescriptionData } = extractPrescription(
    data.assistant_text ?? "",
  );

  return {
    model: data.model,
    user_text: data.user_text,
    assistant_text: clean,
    audio_url: data.audio_url ?? null,
    prescriptionData,
  };
}

export async function sendAudioMessage(
  blob: Blob,
  speak_response: boolean,
): Promise<ChatApiResponse> {
  const form = new FormData();
  form.append("audio", blob, "recording.webm");
  form.append("system_prompt", MEDICAL_SYSTEM_PROMPT);
  form.append("speak_response", String(speak_response));

  const res = await fetch(`${BACKEND}/chat/audio`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || `Audio request failed: ${res.status}`);
  }

  const data = await res.json();
  const { clean, data: prescriptionData } = extractPrescription(
    data.assistant_text ?? "",
  );

  return {
    model: data.model,
    user_text: data.user_text,
    assistant_text: clean,
    audio_url: data.audio_url ?? null,
    prescriptionData,
  };
}

export function getAudioUrl(path: string): string {
  return `${BACKEND}${path}`;
}
