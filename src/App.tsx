import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ChatHeader from "./components/ChatHeader";
import ChatInput from "./components/ChatInput";
import DoctorAvatar from "./components/DoctorAvatar.tsx";
import PrescriptionModal from "./components/PrescriptionModel.tsx";
import MessageBubble from "./components/MessageBubble";
import { EmptyState, TypingIndicator } from "./components/MedUi.tsx";
import { sendAudioMessage, sendChatMessage } from "./services/api";
import type { AvatarState, ChatMessage, PrescriptionData } from "./types/chat";
import "./index.css";

function randomId() {
  return Math.random().toString(36).slice(2, 10);
}

const PRESCRIPTION_KEYWORDS = [
  "prescription",
  "prescribe",
  "write a rx",
  "generate rx",
  "write rx",
  "prescribing",
  "write me a prescription",
];

function detectPrescriptionIntent(text: string): boolean {
  const lower = text.toLowerCase();
  return PRESCRIPTION_KEYWORDS.some((kw) => lower.includes(kw));
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [avatarState, setAvatarState] = useState<AvatarState>("idle");
  const [speakResponse, setSpeakResponse] = useState(false);
  const [showRxModal, setShowRxModal] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Check backend health on mount
  useEffect(() => {
    fetch("http://127.0.0.1:8000/health", { signal: AbortSignal.timeout(3000) })
      .then((r) => r.ok && setBackendOnline(true))
      .catch(() => setBackendOnline(false));
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Build conversation history for API
  const history = useMemo(
    () =>
      messages
        .filter((m) => !m.isStreaming)
        .map((m) => ({ role: m.role, content: m.text })),
    [messages],
  );

  // Core message sender
  const handleSendText = useCallback(
    async (text: string) => {
      // Check for prescription intent
      if (detectPrescriptionIntent(text)) {
        setShowRxModal(true);
        return;
      }

      const userMsg: ChatMessage = { id: randomId(), role: "user", text };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);
      setAvatarState("thinking");

      try {
        const res = await sendChatMessage({
          message: text,
          history,
          speak_response: speakResponse,
        });

        setAvatarState(res.audio_url ? "speaking" : "ready");

        const assistantMsg: ChatMessage = {
          id: randomId(),
          role: "assistant",
          text: res.assistant_text,
          audioUrl: res.audio_url ?? null,
          transcriptVisible: false,
          isStreaming: true,
          prescriptionData: res.prescriptionData ?? null,
        };

        setMessages((prev) => [...prev, assistantMsg]);

        // Mark streaming done after text has been revealed
        const streamDuration =
          Math.ceil(res.assistant_text.length / 4) * 12 + 500;
        setTimeout(() => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id ? { ...m, isStreaming: false } : m,
            ),
          );
          setAvatarState("idle");
        }, streamDuration);
      } catch (err) {
        const errMsg: ChatMessage = {
          id: randomId(),
          role: "assistant",
          text:
            err instanceof Error
              ? `⚠ ${err.message}`
              : "An error occurred. Please check the backend connection.",
          isStreaming: false,
        };
        setMessages((prev) => [...prev, errMsg]);
        setAvatarState("idle");
      } finally {
        setLoading(false);
      }
    },
    [history, speakResponse],
  );

  // Audio/voice message sender
  const handleSendAudio = useCallback(
    async (blob: Blob) => {
      const placeholder: ChatMessage = {
        id: randomId(),
        role: "user",
        text: "🎙 Voice message…",
      };
      setMessages((prev) => [...prev, placeholder]);
      setLoading(true);
      setAvatarState("thinking");

      try {
        const res = await sendAudioMessage(blob, speakResponse);

        // Update placeholder with actual transcription
        setMessages((prev) =>
          prev.map((m) =>
            m.id === placeholder.id
              ? { ...m, text: res.user_text || "Voice message" }
              : m,
          ),
        );

        setAvatarState(res.audio_url ? "speaking" : "ready");

        const assistantMsg: ChatMessage = {
          id: randomId(),
          role: "assistant",
          text: res.assistant_text,
          audioUrl: res.audio_url ?? null,
          transcriptVisible: false,
          isStreaming: true,
          prescriptionData: res.prescriptionData ?? null,
        };

        setMessages((prev) => [...prev, assistantMsg]);

        const streamDuration =
          Math.ceil(res.assistant_text.length / 4) * 12 + 500;
        setTimeout(() => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id ? { ...m, isStreaming: false } : m,
            ),
          );
          setAvatarState("idle");
        }, streamDuration);
      } catch (err) {
        const errMsg: ChatMessage = {
          id: randomId(),
          role: "assistant",
          text:
            err instanceof Error ? `⚠ ${err.message}` : "Voice request failed.",
          isStreaming: false,
        };
        setMessages((prev) => [...prev, errMsg]);
        setAvatarState("idle");
      } finally {
        setLoading(false);
      }
    },
    [speakResponse],
  );

  // Handle prescription form submission
  const handlePrescriptionSubmit = useCallback(
    async (data: PrescriptionData) => {
      setShowRxModal(false);

      const rxSummary = `Please generate a prescription with the following details:
Doctor: ${data.doctorName}, ${data.specialty}
Patient: ${data.patientName}, Age ${data.patientAge}
Diagnosis: ${data.diagnosis}
Medication: ${data.medication}
Dosage: ${data.dosage}
Frequency: ${data.frequency}
Duration: ${data.duration}
Instructions: ${data.instructions}`;

      const userMsg: ChatMessage = {
        id: randomId(),
        role: "user",
        text:
          "Generate prescription →  " +
          data.patientName +
          " / " +
          data.medication,
      };

      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);
      setAvatarState("thinking");

      try {
        const res = await sendChatMessage({
          message: rxSummary,
          history,
          speak_response: false,
        });

        setAvatarState("ready");

        const assistantMsg: ChatMessage = {
          id: randomId(),
          role: "assistant",
          text: res.assistant_text || "Prescription generated successfully.",
          audioUrl: null,
          isStreaming: true,
          prescriptionData: res.prescriptionData ?? data, // fallback to submitted data
        };

        setMessages((prev) => [...prev, assistantMsg]);

        const streamDuration =
          Math.ceil((res.assistant_text?.length ?? 80) / 4) * 12 + 500;
        setTimeout(() => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id ? { ...m, isStreaming: false } : m,
            ),
          );
          setAvatarState("idle");
        }, streamDuration);
      } catch {
        // Fallback: render prescription card directly from form data
        const fallbackMsg: ChatMessage = {
          id: randomId(),
          role: "assistant",
          text: `Prescription generated for ${data.patientName} — ${data.medication} ${data.dosage}, ${data.frequency} for ${data.duration}.`,
          isStreaming: false,
          prescriptionData: data,
        };
        setMessages((prev) => [...prev, fallbackMsg]);
        setAvatarState("idle");
      } finally {
        setLoading(false);
      }
    },
    [history],
  );

  const handleToggleTranscript = useCallback((id: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, transcriptVisible: !m.transcriptVisible } : m,
      ),
    );
  }, []);

  const handleQuickStart = useCallback(
    (text: string) => {
      handleSendText(text);
    },
    [handleSendText],
  );

  // Avatar capability panel content
  const capabilities = [
    { icon: "🩺", label: "Diagnosis support" },
    { icon: "💊", label: "Drug information" },
    { icon: "℞", label: "Prescription drafting" },
    { icon: "📋", label: "Clinical documentation" },
    { icon: "🔬", label: "Medical research" },
    { icon: "👤", label: "Session memory" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 flex flex-col gap-5">
        {/* Header */}
        <ChatHeader backendOnline={backendOnline} />

        {/* Main layout */}
        <div
          className="grid gap-5 lg:grid-cols-[1fr_280px]"
          style={{ minHeight: "calc(100vh - 200px)" }}
        >
          {/* Chat panel */}
          <div
            className="flex flex-col rounded-3xl overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,22,40,0.85) 0%, rgba(4,12,26,0.95) 100%)",
              border: "1px solid var(--border)",
              minHeight: "70vh",
            }}
          >
            {/* Messages area */}
            <div className="flex-1 overflow-y-auto scroll-clean p-5 space-y-4">
              {messages.length === 0 ? (
                <EmptyState onQuickStart={handleQuickStart} />
              ) : (
                messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    message={msg}
                    onToggleTranscript={handleToggleTranscript}
                  />
                ))
              )}

              {loading && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>

            {/* Input area */}
            <div
              className="p-4 border-t"
              style={{ borderColor: "var(--border)" }}
            >
              <ChatInput
                loading={loading}
                speakResponse={speakResponse}
                onToggleSpeakResponse={() => setSpeakResponse((p) => !p)}
                onSendText={handleSendText}
                onSendAudio={handleSendAudio}
                onOpenPrescription={() => setShowRxModal(true)}
              />
            </div>
          </div>

          {/* Right sidebar — Doctor avatar + capabilities */}
          <div className="flex flex-col gap-4">
            {/* Avatar card */}
            <div
              className="rounded-3xl p-6 flex flex-col items-center"
              style={{
                background:
                  "linear-gradient(160deg, rgba(14,165,233,0.08) 0%, rgba(7,22,40,0.90) 100%)",
                border: "1px solid var(--border-mid)",
              }}
            >
              <DoctorAvatar state={avatarState} />
            </div>

            {/* Capabilities */}
            <div
              className="rounded-3xl p-5"
              style={{
                background:
                  "linear-gradient(160deg, rgba(7,22,40,0.88) 0%, rgba(4,12,26,0.96) 100%)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="text-xs font-semibold mb-3 uppercase tracking-widest"
                style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}
              >
                Clinical Capabilities
              </div>
              <div className="space-y-2">
                {capabilities.map(({ icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                    style={{
                      background: "rgba(14,165,233,0.04)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span className="text-base w-5 text-center">{icon}</span>
                    <span
                      className="text-sm"
                      style={{ color: "var(--text-soft)" }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical disclaimer */}
            <div
              className="rounded-2xl p-4 text-xs leading-relaxed"
              style={{
                background: "var(--gold-dim)",
                border: "1px solid rgba(245,158,11,0.20)",
                color: "rgba(245,158,11,0.75)",
              }}
            >
              <strong className="block mb-1" style={{ color: "var(--gold)" }}>
                ⚠ Demo Environment
              </strong>
              This is a demonstration assistant. All responses and generated
              prescriptions are for demo purposes only and should not be used
              clinically.
            </div>
          </div>
        </div>
      </div>

      {/* Prescription modal */}
      {showRxModal && (
        <PrescriptionModal
          onSubmit={handlePrescriptionSubmit}
          onCancel={() => setShowRxModal(false)}
        />
      )}
    </div>
  );
}
