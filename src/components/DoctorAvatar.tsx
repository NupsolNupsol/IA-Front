import type { AvatarState } from "../types/chat";

type Props = {
  state: AvatarState;
};

const DoctorSVG = () => (
  <svg
    viewBox="0 0 100 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* White coat body */}
    <rect
      x="16"
      y="76"
      width="68"
      height="52"
      rx="12"
      fill="white"
      opacity="0.96"
    />
    {/* Coat shadow/depth */}
    <rect
      x="16"
      y="76"
      width="68"
      height="8"
      rx="6"
      fill="#e2e8f0"
      opacity="0.6"
    />
    {/* Lapels */}
    <path d="M44 76 L50 90 L38 76Z" fill="#dde3ec" />
    <path d="M56 76 L50 90 L62 76Z" fill="#dde3ec" />
    {/* Shirt/scrubs under */}
    <rect
      x="38"
      y="78"
      width="24"
      height="18"
      rx="2"
      fill="#bfdbfe"
      opacity="0.7"
    />
    {/* Pocket */}
    <rect x="58" y="86" width="16" height="10" rx="3" fill="#dbeafe" />
    <line x1="61" y1="91" x2="71" y2="91" stroke="#93c5fd" strokeWidth="1" />
    <line x1="61" y1="94" x2="68" y2="94" stroke="#93c5fd" strokeWidth="0.7" />
    {/* Head */}
    <circle cx="50" cy="46" r="26" fill="#fde8cc" />
    {/* Hair */}
    <path
      d="M24 40 Q26 18 50 16 Q74 18 76 40 Q72 30 50 28 Q28 30 24 40Z"
      fill="#374151"
    />
    {/* Side hair */}
    <path
      d="M24 40 Q22 46 24 52"
      stroke="#374151"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M76 40 Q78 46 76 52"
      stroke="#374151"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
    {/* Ears */}
    <ellipse cx="24" cy="47" rx="4.5" ry="6" fill="#f5d0a9" />
    <ellipse cx="76" cy="47" rx="4.5" ry="6" fill="#f5d0a9" />
    {/* Eye whites */}
    <ellipse cx="41" cy="44" rx="5" ry="5.5" fill="white" />
    <ellipse cx="59" cy="44" rx="5" ry="5.5" fill="white" />
    {/* Irises */}
    <circle cx="41" cy="44" r="3.2" fill="#1e3a5f" />
    <circle cx="59" cy="44" r="3.2" fill="#1e3a5f" />
    {/* Pupils */}
    <circle cx="41" cy="44" r="1.6" fill="#0f172a" />
    <circle cx="59" cy="44" r="1.6" fill="#0f172a" />
    {/* Eye shine */}
    <circle cx="42.5" cy="42.5" r="1" fill="white" />
    <circle cx="60.5" cy="42.5" r="1" fill="white" />
    {/* Nose */}
    <path
      d="M47 52 Q50 57 53 52"
      stroke="#c4895a"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
    {/* Smile */}
    <path
      d="M42 60 Q50 66 58 60"
      stroke="#b07850"
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
    />
    {/* Cheek blush */}
    <ellipse cx="35" cy="54" rx="5" ry="3" fill="#fca5a5" opacity="0.2" />
    <ellipse cx="65" cy="54" rx="5" ry="3" fill="#fca5a5" opacity="0.2" />
    {/* Stethoscope */}
    <path
      d="M34 80 Q24 80 24 92 Q24 104 34 104 Q41 104 41 97"
      stroke="#94a3b8"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="41" cy="96" r="5.5" fill="#64748b" />
    <circle cx="41" cy="96" r="3" fill="#475569" />
    {/* Stethoscope earpiece dots */}
    <circle cx="31" cy="79" r="2" fill="#94a3b8" />
  </svg>
);

const ThinkingDots = () => (
  <div className="flex items-center justify-center gap-1.5 py-1">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="w-2 h-2 rounded-full"
        style={{
          background: "var(--teal-light)",
          animation: "dot-bounce 1.2s ease-in-out infinite",
          animationDelay: `${i * 0.16}s`,
        }}
      />
    ))}
  </div>
);

const WaveformBars = () => (
  <div className="flex items-center justify-center gap-0.5 py-1">
    {[0, 1, 2, 3, 4, 3, 2, 1, 0].map((h, i) => (
      <div
        key={i}
        className="w-1 rounded-full"
        style={{
          background: "var(--emerald)",
          animation: "waveform 0.8s ease-in-out infinite",
          animationDelay: `${i * 0.08}s`,
          height: `${4 + h * 4}px`,
        }}
      />
    ))}
  </div>
);

const stateConfig = {
  idle: { label: "Ready", color: "var(--teal-light)", dot: "var(--teal)" },
  thinking: { label: "Analyzing…", color: "var(--gold)", dot: "var(--gold)" },
  speaking: {
    label: "Speaking",
    color: "var(--emerald)",
    dot: "var(--emerald)",
  },
  ready: { label: "Listening", color: "var(--teal-light)", dot: "var(--teal)" },
};

export default function DoctorAvatar({ state }: Props) {
  const cfg = stateConfig[state];

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Avatar wrapper with state-based ring */}
      <div className="relative">
        {/* Outer glow ring */}
        {state === "thinking" && (
          <div
            className="absolute inset-0 rounded-full"
            style={{
              animation: "pulse-ring 1.4s ease-out infinite",
              zIndex: 0,
            }}
          />
        )}
        {state === "speaking" && (
          <div
            className="absolute inset-0 rounded-full"
            style={{ animation: "speak-ring 1s ease-out infinite", zIndex: 0 }}
          />
        )}

        {/* Avatar circle */}
        <div
          className={[
            "relative z-10 w-28 h-28 rounded-full overflow-hidden",
            "flex items-center justify-center",
            state === "idle" ? "avatar-float" : "",
          ].join(" ")}
          style={{
            background: "linear-gradient(160deg, #0b2540 0%, #051525 100%)",
            border: `2px solid ${state === "speaking" ? "var(--emerald)" : state === "thinking" ? "var(--gold)" : "var(--border-mid)"}`,
            boxShadow: `0 0 30px rgba(14, 165, 233, 0.12)`,
            transition: "border-color 0.4s ease",
          }}
        >
          <div className="w-24 h-24 -mb-2">
            <DoctorSVG />
          </div>
        </div>
      </div>

      {/* Name + status */}
      <div className="text-center space-y-1">
        <div
          className="text-sm font-semibold tracking-tight"
          style={{ color: "var(--text)" }}
        >
          Dr. MedAssist
        </div>
        <div
          className="text-xs font-medium"
          style={{ color: "var(--text-soft)", letterSpacing: "0.04em" }}
        >
          MEDICORE AI — v2.1
        </div>
      </div>

      {/* State indicator */}
      <div
        className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
        style={{
          background: "rgba(14, 165, 233, 0.07)",
          border: "1px solid var(--border)",
          color: cfg.color,
          transition: "color 0.3s ease",
        }}
      >
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: cfg.dot,
            boxShadow: `0 0 6px ${cfg.dot}`,
          }}
        />
        {state === "thinking" ? <ThinkingDots /> : cfg.label}
      </div>

      {/* Waveform when speaking */}
      {state === "speaking" && (
        <div
          className="px-4 py-2 rounded-xl"
          style={{
            background: "var(--emerald-dim)",
            border: "1px solid rgba(16,185,129,0.18)",
          }}
        >
          <WaveformBars />
        </div>
      )}
    </div>
  );
}
