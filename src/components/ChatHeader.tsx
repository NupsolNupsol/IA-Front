type Props = {
  backendOnline: boolean;
};

export default function ChatHeader({ backendOnline }: Props) {
  return (
    <header
      className="rounded-3xl px-7 py-5 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, rgba(14,165,233,0.10) 0%, rgba(7,22,40,0.92) 70%)",
        border: "1px solid var(--border-mid)",
        boxShadow:
          "0 0 60px rgba(14,165,233,0.07), 0 0 0 1px rgba(14,165,233,0.06) inset",
      }}
    >
      {/* Background mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 5% 50%, rgba(14,165,233,0.12), transparent 35%), " +
            "radial-gradient(circle at 95% 20%, rgba(16,185,129,0.07), transparent 30%)",
        }}
      />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand */}
        <div className="flex items-center gap-4">
          {/* Logo mark */}
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #0f2d54 0%, #0a3a6b 100%)",
              border: "1px solid rgba(14,165,233,0.25)",
              boxShadow: "0 8px 24px rgba(14,165,233,0.12)",
            }}
          >
            {/* Medical cross icon */}
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
              <rect x="12" y="4" width="8" height="24" rx="3" fill="#38bdf8" />
              <rect x="4" y="12" width="24" height="8" rx="3" fill="#38bdf8" />
            </svg>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                style={{
                  background: "rgba(16,185,129,0.12)",
                  border: "1px solid rgba(16,185,129,0.25)",
                  color: "var(--emerald)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Medical AI
              </span>
              {/* Status dot */}
              <div className="flex items-center gap-1.5">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: backendOnline
                      ? "var(--emerald)"
                      : "var(--gold)",
                    boxShadow: `0 0 6px ${backendOnline ? "var(--emerald)" : "var(--gold)"}`,
                  }}
                />
                <span
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {backendOnline ? "Backend connected" : "API mode"}
                </span>
              </div>
            </div>

            <h1
              className="text-2xl md:text-3xl font-bold tracking-tight"
              style={{
                color: "var(--text)",
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
              }}
            >
              MedAssist AI
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--text-soft)" }}>
              Clinical intelligence for healthcare professionals · MediCore
              Solutions
            </p>
          </div>
        </div>

        {/* Capability indicators */}
        <div className="grid grid-cols-3 gap-2 lg:w-auto">
          {[
            {
              icon: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"
                    stroke="#38bdf8"
                    strokeWidth="1.8"
                  />
                </svg>
              ),
              label: "Mode",
              value: "Medical Only",
            },
            {
              icon: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <polyline
                    points="22 12 18 12 15 21 9 3 6 12 2 12"
                    stroke="#10b981"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              label: "Interface",
              value: "Text + Voice",
            },
            {
              icon: (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="7"
                    height="7"
                    rx="1.5"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="14"
                    y="3"
                    width="7"
                    height="7"
                    rx="1.5"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="3"
                    y="14"
                    width="7"
                    height="7"
                    rx="1.5"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M14 14h3v3m0 0v3m0-3h3"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              label: "Features",
              value: "Rx Drafting",
            },
          ].map(({ icon, label, value }) => (
            <div
              key={label}
              className="rounded-2xl px-3 py-3"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="flex items-center gap-1.5 mb-1"
                style={{ color: "var(--text-soft)" }}
              >
                {icon}
                <span
                  className="text-xs"
                  style={{
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontSize: "10px",
                  }}
                >
                  {label}
                </span>
              </div>
              <div
                className="text-sm font-semibold"
                style={{ color: "var(--text)" }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
