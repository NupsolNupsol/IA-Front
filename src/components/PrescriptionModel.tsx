import { useState } from "react";
import type { PrescriptionData } from "../types/chat";

type Props = {
  onSubmit: (data: PrescriptionData) => void;
  onCancel: () => void;
};

const today = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const EMPTY: PrescriptionData = {
  doctorName: "",
  specialty: "",
  patientName: "",
  patientAge: "",
  date: today,
  diagnosis: "",
  medication: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
  notes: "DEMO PRESCRIPTION — NOT FOR CLINICAL USE",
};

type Field = {
  key: keyof PrescriptionData;
  label: string;
  placeholder: string;
  hint?: string;
  span?: "full" | "half";
};

const FIELDS: Field[] = [
  {
    key: "doctorName",
    label: "Physician Name",
    placeholder: "Dr. Jane Smith",
    span: "half",
  },
  {
    key: "specialty",
    label: "Specialty",
    placeholder: "Internal Medicine",
    span: "half",
  },
  {
    key: "patientName",
    label: "Patient Name",
    placeholder: "John Doe",
    span: "half",
  },
  { key: "patientAge", label: "Patient Age", placeholder: "45", span: "half" },
  { key: "date", label: "Date", placeholder: today, span: "full" },
  {
    key: "diagnosis",
    label: "Diagnosis / Indication",
    placeholder: "Type 2 Diabetes Mellitus",
    span: "full",
  },
  {
    key: "medication",
    label: "Medication",
    placeholder: "Metformin HCl",
    span: "full",
  },
  {
    key: "dosage",
    label: "Dosage & Strength",
    placeholder: "500mg",
    span: "half",
  },
  {
    key: "frequency",
    label: "Frequency",
    placeholder: "Twice daily with meals",
    span: "half",
  },
  { key: "duration", label: "Duration", placeholder: "30 days", span: "half" },
  {
    key: "instructions",
    label: "Special Instructions",
    placeholder: "Take with food. Monitor blood glucose.",
    span: "full",
  },
];

export default function PrescriptionModal({ onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<PrescriptionData>(EMPTY);
  const [errors, setErrors] = useState<
    Partial<Record<keyof PrescriptionData, boolean>>
  >({});

  const required: (keyof PrescriptionData)[] = [
    "doctorName",
    "specialty",
    "patientName",
    "patientAge",
    "diagnosis",
    "medication",
    "dosage",
    "frequency",
    "duration",
  ];

  const handleChange = (key: keyof PrescriptionData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: false }));
  };

  const handleSubmit = () => {
    const newErrors: Partial<Record<keyof PrescriptionData, boolean>> = {};
    let hasError = false;
    for (const k of required) {
      if (!form[k]?.trim()) {
        newErrors[k] = true;
        hasError = true;
      }
    }
    if (hasError) {
      setErrors(newErrors);
      return;
    }
    onSubmit(form);
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(4, 12, 26, 0.80)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        className="w-full max-w-2xl rounded-3xl overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #071628 0%, #0a1c36 100%)",
          border: "1px solid var(--border-mid)",
          boxShadow:
            "0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(14,165,233,0.08) inset",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div
          className="px-7 py-5 flex items-center justify-between"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl" style={{ color: "var(--gold)" }}>
                ℞
              </span>
              <h2
                className="text-lg font-semibold tracking-tight"
                style={{ color: "var(--text)" }}
              >
                New Prescription
              </h2>
            </div>
            <p className="text-sm" style={{ color: "var(--text-soft)" }}>
              MediCore Clinical Solutions · Demo Environment
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg transition"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid var(--border)",
              color: "var(--text-soft)",
            }}
          >
            ×
          </button>
        </div>

        {/* Demo badge */}
        <div className="px-7 pt-4">
          <div
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg"
            style={{
              background: "var(--gold-dim)",
              color: "var(--gold)",
              border: "1px solid rgba(245,158,11,0.25)",
              letterSpacing: "0.04em",
            }}
          >
            ⚠ DEMO — This prescription is for demonstration purposes only
          </div>
        </div>

        {/* Form fields */}
        <div className="px-7 py-5">
          <div className="grid grid-cols-2 gap-4">
            {FIELDS.map(({ key, label, placeholder, span }) => {
              const isError = !!errors[key];
              const isLong = key === "instructions";
              const Tag = isLong ? "textarea" : "input";

              return (
                <div
                  key={key}
                  className={span === "full" ? "col-span-2" : "col-span-1"}
                >
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{
                      color: isError ? "var(--red)" : "var(--text-soft)",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                    {required.includes(key) && (
                      <span style={{ color: "var(--teal)", marginLeft: 3 }}>
                        *
                      </span>
                    )}
                  </label>
                  <Tag
                    value={form[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                    placeholder={placeholder}
                    rows={isLong ? 2 : undefined}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none transition"
                    style={{
                      background: isError
                        ? "rgba(244, 63, 94, 0.06)"
                        : "rgba(14, 165, 233, 0.06)",
                      border: `1px solid ${isError ? "rgba(244,63,94,0.35)" : "var(--border)"}`,
                      color: "var(--text)",
                      resize: "none",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = isError
                        ? "var(--red)"
                        : "var(--border-strong)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = isError
                        ? "rgba(244,63,94,0.35)"
                        : "var(--border)")
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div
          className="px-7 py-5 flex items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl text-sm font-medium transition"
            style={{
              border: "1px solid var(--border)",
              background: "rgba(255,255,255,0.04)",
              color: "var(--text-soft)",
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
              color: "white",
              boxShadow: "0 4px 20px rgba(14,165,233,0.25)",
            }}
          >
            <span>℞</span>
            Generate Prescription
          </button>
        </div>
      </div>
    </div>
  );
}
