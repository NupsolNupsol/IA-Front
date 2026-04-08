import { useEffect, useRef, useState } from "react";
import PrescriptionCard from "./PrescriptionCard.tsx";
import type { ChatMessage } from "../types/chat";
import { getAudioUrl } from "../services/api";

const STREAM_SPEED = 12; // ms per tick
const STREAM_CHUNK = 4; // chars per tick

type Props = {
  message: ChatMessage;
  onToggleTranscript: (id: string) => void;
};

function StreamingText({ text, active }: { text: string; active: boolean }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    // If it's not actively streaming, do absolutely nothing in the effect.
    if (!active) return;

    let index = 0;

    // The state update is now safely inside the async interval callback
    const timer = setInterval(() => {
      index += STREAM_CHUNK;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(timer);
      }
    }, STREAM_SPEED);

    // Cleanup function
    return () => clearInterval(timer);
  }, [text, active]);

  // Make the decision during render, not inside the effect!
  const contentToDisplay = active ? displayed : text;
  const done = active ? displayed.length >= text.length : true;

  return (
    <p
      className="whitespace-pre-wrap text-[15px] leading-relaxed"
      style={{ color: "var(--text)" }}
    >
      {contentToDisplay}
      {!done && (
        <span
          className="cursor-blink ml-0.5 inline-block w-0.5 h-4 rounded-sm align-text-bottom"
          style={{ background: "var(--teal-light)" }}
        />
      )}
    </p>
  );
}

function AudioMessage({
  src,
  transcriptVisible,
  transcriptText,
  onToggle,
}: {
  src: string;
  transcriptVisible: boolean;
  transcriptText: string;
  onToggle: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  return (
    <div className="space-y-3">
      {/* Audio header row */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-2xl flex-shrink-0"
          style={{
            background: "var(--teal-dim)",
            border: "1px solid var(--border-mid)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 18.5a6.5 6.5 0 0 0 6.5-6.5V8.5a6.5 6.5 0 0 0-13 0V12A6.5 6.5 0 0 0 12 18.5Z"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
            <path
              d="M19.5 12a7.5 7.5 0 0 1-15 0"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <line
              x1="12"
              y1="21"
              x2="12"
              y2="23"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <div
            className="text-sm font-semibold"
            style={{ color: "var(--text)" }}
          >
            Voice Response
          </div>
          <div className="text-xs" style={{ color: "var(--text-soft)" }}>
            {playing
              ? "Playing…"
              : "Tap to listen · or reveal transcript below"}
          </div>
        </div>
      </div>

      {/* Audio player */}
      <div className="audio-shell">
        <audio
          ref={audioRef}
          controls
          src={src}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        >
          Your browser does not support audio.
        </audio>
      </div>

      {/* Transcript toggle */}
      <button
        onClick={onToggle}
        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-full transition"
        style={{
          background: transcriptVisible
            ? "var(--teal-dim)"
            : "rgba(255,255,255,0.05)",
          border: `1px solid ${transcriptVisible ? "var(--border-mid)" : "var(--border)"}`,
          color: transcriptVisible ? "var(--teal-light)" : "var(--text-soft)",
        }}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            transition: "transform 0.2s",
            transform: transcriptVisible ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <polyline
            points="6 9 12 15 18 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {transcriptVisible ? "Hide transcript" : "Show in text"}
      </button>

      {/* Transcript */}
      <div
        className={`transcript-panel ${transcriptVisible ? "visible" : "hidden"}`}
      >
        <div
          className="rounded-2xl px-4 py-4 text-sm leading-relaxed"
          style={{
            background: "rgba(0,0,0,0.20)",
            border: "1px solid var(--border)",
            color: "var(--text-soft)",
            fontStyle: "italic",
          }}
        >
          {transcriptText}
        </div>
      </div>
    </div>
  );
}

export default function MessageBubble({ message, onToggleTranscript }: Props) {
  const isUser = message.role === "user";
  const hasAudio = !!message.audioUrl;
  const hasPrescription = !!message.prescriptionData;

  const bubbleBase: React.CSSProperties = {
    maxWidth: "88%",
    borderRadius: "24px",
    padding: "16px 20px",
    transition: "box-shadow 0.2s ease",
  };

  const userStyle: React.CSSProperties = {
    ...bubbleBase,
    background: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
    boxShadow: "0 8px 32px rgba(14, 165, 233, 0.18)",
    color: "white",
    borderBottomRightRadius: "8px",
  };

  const assistantStyle: React.CSSProperties = {
    ...bubbleBase,
    background:
      "linear-gradient(160deg, rgba(14,165,233,0.08) 0%, rgba(7,22,40,0.90) 100%)",
    border: "1px solid var(--border)",
    borderBottomLeftRadius: "8px",
  };

  if (hasPrescription && message.prescriptionData) {
    return (
      <div className="flex justify-start msg-appear">
        <div style={{ maxWidth: "96%" }}>
          {/* Summary text first */}
          {message.text && (
            <div className="mb-3 rounded-2xl px-5 py-4" style={assistantStyle}>
              <StreamingText
                text={message.text}
                active={!!message.isStreaming}
              />
            </div>
          )}
          {/* Prescription card */}
          <PrescriptionCard data={message.prescriptionData} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex ${isUser ? "justify-end msg-appear-r" : "justify-start msg-appear"}`}
    >
      {/* Assistant avatar dot */}
      {!isUser && (
        <div
          className="w-7 h-7 rounded-full flex-shrink-0 mr-2 mt-1 flex items-center justify-center text-xs font-bold"
          style={{
            background: "linear-gradient(135deg, #0369a1, #0ea5e9)",
            color: "white",
            fontSize: "10px",
            letterSpacing: "0",
          }}
        >
          ✦
        </div>
      )}

      <div style={isUser ? userStyle : assistantStyle}>
        {!isUser && hasAudio ? (
          <AudioMessage
            src={getAudioUrl(message.audioUrl!)}
            transcriptVisible={!!message.transcriptVisible}
            transcriptText={message.text}
            onToggle={() => onToggleTranscript(message.id)}
          />
        ) : (
          <StreamingText
            text={message.text}
            active={!isUser && !!message.isStreaming}
          />
        )}
      </div>
    </div>
  );
}
