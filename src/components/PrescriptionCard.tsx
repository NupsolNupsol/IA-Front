import type { PrescriptionData } from "../types/chat";

type Props = {
  data: PrescriptionData;
  onClose?: () => void;
};

export default function PrescriptionCard({ data, onClose }: Props) {
  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const html = `<!DOCTYPE html>
<html>
<head>
  <title>Prescription — ${data.patientName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 40px 20px; }
    .rx { background: white; width: 100%; max-width: 680px; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #0f2d54 0%, #0a3a6b 100%); color: white; padding: 28px 32px; display: flex; justify-content: space-between; align-items: flex-start; }
    .clinic-name { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
    .clinic-sub  { font-size: 12px; opacity: 0.7; margin-top: 4px; }
    .clinic-info { text-align: right; font-size: 11px; opacity: 0.75; line-height: 1.6; }
    .body { padding: 28px 32px; }
    .demo-badge { background: #fef3c7; border: 1px solid #fbbf24; color: #92400e; padding: 6px 14px; border-radius: 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 20px; display: inline-block; }
    .row { display: flex; border-bottom: 1px solid #f1f5f9; padding: 10px 0; }
    .row:last-child { border-bottom: none; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8; width: 140px; flex-shrink: 0; padding-top: 2px; font-weight: 600; }
    .value { font-size: 14px; color: #0f172a; font-weight: 500; line-height: 1.5; }
    .rx-symbol { font-size: 48px; color: #0e7490; font-weight: 800; float: left; margin-right: 12px; line-height: 1; }
    .med-block { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 10px; padding: 16px 20px; margin: 16px 0; }
    .med-name { font-size: 18px; font-weight: 700; color: #0c4a6e; }
    .med-details { display: flex; gap: 20px; margin-top: 8px; }
    .med-detail { font-size: 13px; color: #0369a1; }
    .med-detail strong { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #7dd3fc; font-weight: 600; margin-bottom: 2px; }
    .sig-area { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 24px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
    .sig-line { border-top: 1px solid #0f172a; width: 180px; padding-top: 6px; font-size: 11px; color: #64748b; }
    .date-block { text-align: right; font-size: 12px; color: #64748b; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 12px 32px; display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="rx">
    <div class="header">
      <div>
        <div class="clinic-name">MediCore Clinical Solutions</div>
        <div class="clinic-sub">Advanced Healthcare & Clinical Excellence</div>
      </div>
      <div class="clinic-info">
        1240 Medical Center Drive, Suite 400<br/>
        San Francisco, CA 94102<br/>
        Tel: (415) 555-0200 | Fax: (415) 555-0201<br/>
        License #: MC-2024-SF-001
      </div>
    </div>
    <div class="body">
      <div class="demo-badge">⚠ Demo Prescription — Not for Clinical Use</div>

      <div class="row">
        <div class="label">Physician</div>
        <div class="value">${data.doctorName}${data.specialty ? `, ${data.specialty}` : ""}</div>
      </div>
      <div class="row">
        <div class="label">Patient</div>
        <div class="value">${data.patientName}, Age ${data.patientAge}</div>
      </div>
      <div class="row">
        <div class="label">Date</div>
        <div class="value">${data.date}</div>
      </div>
      <div class="row">
        <div class="label">Diagnosis</div>
        <div class="value">${data.diagnosis}</div>
      </div>

      <div class="med-block">
        <div><span class="rx-symbol">℞</span>
          <div class="med-name">${data.medication}</div>
        </div>
        <div style="clear:both"></div>
        <div class="med-details">
          <div class="med-detail"><strong>Dosage</strong>${data.dosage}</div>
          <div class="med-detail"><strong>Frequency</strong>${data.frequency}</div>
          <div class="med-detail"><strong>Duration</strong>${data.duration}</div>
        </div>
      </div>

      ${data.instructions ? `<div class="row"><div class="label">Instructions</div><div class="value">${data.instructions}</div></div>` : ""}
      ${data.notes ? `<div class="row"><div class="label">Notes</div><div class="value" style="color:#92400e">${data.notes}</div></div>` : ""}

      <div class="sig-area">
        <div>
          <div class="sig-line">${data.doctorName}</div>
        </div>
        <div class="date-block">Issued: ${data.date}</div>
      </div>
    </div>
    <div class="footer">
      <span>MediCore ID: MC-${Math.random().toString(36).slice(2, 8).toUpperCase()}</span>
      <span>Generated by MedAssist AI — Demo Use Only</span>
    </div>
  </div>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "white",
        border: "1px solid rgba(14, 165, 233, 0.25)",
        maxWidth: "520px",
      }}
    >
      {/* Header */}

      <div
        className="px-5 py-4 flex items-start justify-between"
        style={{
          background: "linear-gradient(135deg, #0f2d54 0%, #0a3a6b 100%)",
        }}
      >
        <div>
          <div className="text-white font-bold text-base tracking-tight">
            MediCore Clinical Solutions
          </div>
          <div className="text-blue-300 text-xs mt-0.5 opacity-80">
            1240 Medical Center Drive · San Francisco, CA
          </div>
        </div>

        {/* Added a flex container here to hold the Rx symbol AND the close button */}
        <div className="flex items-center gap-4">
          <div
            className="text-2xl select-none"
            style={{ color: "#7dd3fc", fontWeight: 800 }}
          >
            ℞
          </div>
          {/* If onClose is passed down, show the 'X' button */}
          {onClose && (
            <button
              onClick={onClose}
              className="text-white opacity-70 hover:opacity-100 transition text-lg leading-none"
              aria-label="Close"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {/* Demo badge */}
      <div className="px-5 pt-4 pb-0">
        <div
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg"
          style={{
            background: "#fef3c7",
            color: "#92400e",
            border: "1px solid #fcd34d",
            letterSpacing: "0.05em",
          }}
        >
          ⚠ DEMO ONLY — Not for Clinical Use
        </div>
      </div>

      {/* Fields */}
      <div className="px-5 py-4 space-y-0">
        {[
          {
            label: "Physician",
            value: `${data.doctorName}${data.specialty ? `, ${data.specialty}` : ""}`,
          },
          {
            label: "Patient",
            value: `${data.patientName}, Age ${data.patientAge}`,
          },
          { label: "Date", value: data.date },
          { label: "Diagnosis", value: data.diagnosis },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex py-2.5 border-b"
            style={{ borderColor: "#f1f5f9" }}
          >
            <div
              className="text-xs uppercase font-semibold w-28 flex-shrink-0 pt-0.5"
              style={{ color: "#94a3b8", letterSpacing: "0.06em" }}
            >
              {label}
            </div>
            <div className="text-sm font-medium" style={{ color: "#0f172a" }}>
              {value}
            </div>
          </div>
        ))}

        {/* Medication block */}
        <div
          className="my-3 rounded-xl p-4"
          style={{ background: "#f0f9ff", border: "1px solid #bae6fd" }}
        >
          <div className="text-base font-bold" style={{ color: "#0c4a6e" }}>
            {data.medication}
          </div>
          <div className="flex flex-wrap gap-4 mt-2">
            {[
              { k: "Dosage", v: data.dosage },
              { k: "Frequency", v: data.frequency },
              { k: "Duration", v: data.duration },
            ].map(({ k, v }) => (
              <div key={k}>
                <div
                  className="text-xs font-semibold"
                  style={{ color: "#7dd3fc", letterSpacing: "0.05em" }}
                >
                  {k.toUpperCase()}
                </div>
                <div
                  className="text-sm font-medium mt-0.5"
                  style={{ color: "#0369a1" }}
                >
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {data.instructions && (
          <div
            className="flex py-2.5 border-b"
            style={{ borderColor: "#f1f5f9" }}
          >
            <div
              className="text-xs uppercase font-semibold w-28 flex-shrink-0 pt-0.5"
              style={{ color: "#94a3b8", letterSpacing: "0.06em" }}
            >
              Instructions
            </div>
            <div className="text-sm" style={{ color: "#0f172a" }}>
              {data.instructions}
            </div>
          </div>
        )}
      </div>

      {/* Signature line */}
      <div
        className="px-5 py-4 flex items-end justify-between border-t"
        style={{ borderColor: "#e2e8f0" }}
      >
        <div>
          <div
            className="w-40 border-t pt-1.5 text-xs"
            style={{ borderColor: "#0f172a", color: "#64748b" }}
          >
            {data.doctorName}
          </div>
        </div>
        <div className="text-xs" style={{ color: "#94a3b8" }}>
          {data.date}
        </div>
      </div>

      {/* Actions */}
      <div
        className="px-5 py-3 flex items-center justify-between border-t"
        style={{ background: "#f8fafc", borderColor: "#e2e8f0" }}
      >
        <div className="text-xs" style={{ color: "#94a3b8" }}>
          MedAssist AI · Demo Environment
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg transition hover:opacity-90"
          style={{ background: "#0e7490", color: "white" }}
        >
          🖨 Print / Download
        </button>
      </div>
    </div>
  );
}
