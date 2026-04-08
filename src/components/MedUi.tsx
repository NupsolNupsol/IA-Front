export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 msg-appear">
      <div
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, #0369a1, #0ea5e9)",
          color: "white",
          fontSize: "10px",
        }}
      >
        ✦
      </div>
      <div
        className="flex items-center gap-1.5 px-5 py-3 rounded-2xl"
        style={{
          background: "rgba(14,165,233,0.06)",
          border: "1px solid var(--border)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background: "var(--teal)",
              animation: "dot-bounce 1.2s ease-in-out infinite",
              animationDelay: `${i * 0.14}s`,
              opacity: 0.7,
            }}
          />
        ))}
        <span className="ml-1 text-xs" style={{ color: "var(--text-muted)" }}>
          MedAssist is thinking…
        </span>
      </div>
    </div>
  );
}

export function EmptyState({
  onQuickStart,
}: {
  onQuickStart: (text: string) => void;
}) {
  const starters = [
    {
      icon: "🩺",
      title: "Differential Diagnosis",
      text: "Help me build a differential for chest pain with dyspnea in a 58-year-old male.",
      color: "var(--teal-dim)",
      border: "var(--border-mid)",
    },
    {
      icon: "💊",
      title: "Medication Guidance",
      text: "What are the contraindications for metformin in a patient with CKD stage 3?",
      color: "rgba(16,185,129,0.07)",
      border: "rgba(16,185,129,0.20)",
    },
    {
      icon: "℞",
      title: "Write a Prescription",
      text: "I need to write a prescription for a patient with hypertension.",
      color: "var(--gold-dim)",
      border: "rgba(245,158,11,0.20)",
    },
    {
      icon: "📋",
      title: "Clinical Documentation",
      text: "Help me write a SOAP note for a post-op follow-up visit.",
      color: "rgba(14,165,233,0.05)",
      border: "var(--border)",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full py-8 px-4">
      {/* Central mark */}
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: "linear-gradient(135deg, #0f2d54 0%, #0a3a6b 100%)",
          border: "1px solid rgba(14,165,233,0.25)",
          boxShadow: "0 8px 32px rgba(14,165,233,0.12)",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="12" y="4" width="8" height="24" rx="3" fill="#38bdf8" />
          <rect x="4" y="12" width="24" height="8" rx="3" fill="#38bdf8" />
        </svg>
      </div>

      <h2
        className="text-2xl font-bold tracking-tight text-center mb-2"
        style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
      >
        How can I assist you today?
      </h2>
      <p
        className="text-sm text-center mb-8 max-w-sm"
        style={{ color: "var(--text-soft)", lineHeight: "1.7" }}
      >
        I'm your specialized clinical AI. Ask anything in the medical domain —
        diagnosis, medications, documentation, or prescriptions.
      </p>

      {/* Starter cards */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
        {starters.map((s) => (
          <button
            key={s.title}
            onClick={() => onQuickStart(s.text)}
            className="text-left p-4 rounded-2xl transition hover:scale-[1.02]"
            style={{
              background: s.color,
              border: `1px solid ${s.border}`,
            }}
          >
            <div className="text-xl mb-1.5">{s.icon}</div>
            <div
              className="text-sm font-semibold mb-1"
              style={{ color: "var(--text)" }}
            >
              {s.title}
            </div>
            <div
              className="text-xs leading-relaxed"
              style={{ color: "var(--text-soft)" }}
            >
              {s.text.length > 60 ? s.text.slice(0, 57) + "…" : s.text}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
