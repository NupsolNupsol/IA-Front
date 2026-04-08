import { useRef, useState } from "react";

type Props = {
  loading: boolean;
  speakResponse: boolean;
  onToggleSpeakResponse: () => void;
  onSendText: (text: string) => void;
  onSendAudio: (blob: Blob) => void;
  onOpenPrescription: () => void;
};

const QUICK_PROMPTS = [
  {
    label: "Differential Dx",
    text: "Help me build a differential diagnosis for a patient presenting with ",
  },
  { label: "Drug Interaction", text: "Check for interactions between " },
  { label: "Dosage Guide", text: "What is the recommended dosing for " },
  { label: "Write Prescription", text: "__RX__", isRx: true },
];

export default function ChatInput({
  loading,
  speakResponse,
  onToggleSpeakResponse,
  onSendText,
  onSendAudio,
  onOpenPrescription,
}: Props) {
  const [value, setValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!value.trim() || loading) return;
    onSendText(value.trim());
    setValue("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 180) + "px";
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        onSendAudio(blob);
        stream.getTracks().forEach((t) => t.stop());
        if (timerRef.current) clearInterval(timerRef.current);
        setRecordSeconds(0);
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);

      timerRef.current = setInterval(
        () => setRecordSeconds((s) => s + 1),
        1000,
      );
    } catch {
      alert("Microphone access is required for voice input.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  const handleQuick = (q: (typeof QUICK_PROMPTS)[number]) => {
    if (q.isRx) {
      onOpenPrescription();
      return;
    }
    setValue(q.text);
    textareaRef.current?.focus();
  };

  return (
    <div
      className="rounded-3xl p-5"
      style={{
        background:
          "linear-gradient(160deg, rgba(14,165,233,0.07) 0%, rgba(7,22,40,0.88) 100%)",
        border: "1px solid var(--border-mid)",
      }}
    >
      {/* Quick action chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q.label}
            onClick={() => handleQuick(q)}
            disabled={loading}
            className={`chip ${q.isRx ? "gold" : ""}`}
          >
            {q.isRx ? "℞" : "+"} {q.label}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: "rgba(4, 12, 26, 0.75)",
          border: "1px solid var(--border)",
        }}
      >
        <textarea
          ref={textareaRef}
          rows={3}
          value={value}
          disabled={loading || isRecording}
          onChange={handleTextareaChange}
          onKeyDown={handleKeyDown}
          placeholder={
            isRecording
              ? "Recording voice message… speak clearly."
              : "Describe symptoms, ask a clinical question, or request documentation…"
          }
          className="w-full px-5 py-4 outline-none text-sm leading-relaxed"
          style={{
            background: "transparent",
            color: "var(--text)",
            minHeight: "80px",
            maxHeight: "180px",
            resize: "none",
          }}
        />
      </div>

      {/* Bottom controls */}
      <div className="flex items-center justify-between mt-4 gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          {/* Voice toggle */}
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={loading}
            className="relative flex items-center gap-2 h-10 px-4 rounded-2xl text-sm font-medium transition"
            style={{
              background: isRecording
                ? "rgba(244, 63, 94, 0.12)"
                : "rgba(255,255,255,0.05)",
              border: `1px solid ${isRecording ? "rgba(244,63,94,0.40)" : "var(--border)"}`,
              color: isRecording ? "var(--red)" : "var(--text-soft)",
            }}
          >
            {isRecording ? (
              <>
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "var(--red)",
                    animation: "pulse-ring 1s ease-out infinite",
                  }}
                />
                {formatTime(recordSeconds)} · Stop
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 18.5a6.5 6.5 0 0 0 6.5-6.5V8.5a6.5 6.5 0 0 0-13 0V12A6.5 6.5 0 0 0 12 18.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M19.5 12a7.5 7.5 0 0 1-15 0"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1="12"
                    y1="21"
                    x2="12"
                    y2="23"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                Voice
              </>
            )}
          </button>

          {/* Speak response toggle */}
          <button
            type="button"
            onClick={onToggleSpeakResponse}
            className="flex items-center gap-1.5 h-10 px-4 rounded-2xl text-xs font-medium transition"
            style={{
              background: speakResponse
                ? "var(--teal-dim)"
                : "rgba(255,255,255,0.04)",
              border: `1px solid ${speakResponse ? "var(--border-mid)" : "var(--border)"}`,
              color: speakResponse ? "var(--teal-light)" : "var(--text-muted)",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <polygon
                points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {speakResponse && (
                <>
                  <path
                    d="M15.54 8.46a5 5 0 0 1 0 7.07"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19.07 4.93a10 10 0 0 1 0 14.14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>
            Audio replies {speakResponse ? "on" : "off"}
          </button>
        </div>

        {/* Send button */}
        <button
          type="button"
          disabled={loading || !value.trim()}
          onClick={handleSubmit}
          className="h-10 px-6 rounded-2xl text-sm font-semibold transition flex items-center gap-2 disabled:opacity-40"
          style={{
            background: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
            color: "white",
            boxShadow: "0 4px 20px rgba(14,165,233,0.22)",
          }}
        >
          <span>Send</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <line
              x1="22"
              y1="2"
              x2="11"
              y2="13"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <polygon
              points="22 2 15 22 11 13 2 9 22 2"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Bottom hint */}
      <div
        className="mt-3 flex items-center gap-1.5 text-xs"
        style={{ color: "var(--text-muted)" }}
      >
        <div
          className="w-1 h-1 rounded-full"
          style={{
            background: "var(--emerald)",
            boxShadow: "0 0 4px var(--emerald)",
          }}
        />
        <span>
          Medical queries only · Enter to send · Shift+Enter for new line
        </span>
      </div>
    </div>
  );
}
