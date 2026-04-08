export type Role = "user" | "assistant";
export type AvatarState = "idle" | "thinking" | "speaking" | "ready";

export interface PrescriptionData {
  doctorName: string;
  specialty: string;
  patientName: string;
  patientAge: string;
  date: string;
  diagnosis: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  audioUrl?: string | null;
  transcriptVisible?: boolean;
  isStreaming?: boolean;
  prescriptionData?: PrescriptionData | null;
}

export interface ConversationMessage {
  role: Role;
  content: string;
}
