import { Mic, Square } from "lucide-react";
import { useRef, useState } from "react";

type Props = {
  onAudioReady: (blob: Blob) => void;
};

export default function VoiceRecorder({ onAudioReady }: Props) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      onAudioReady(blob);
      stream.getTracks().forEach((track) => track.stop());
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <button
      type="button"
      onClick={isRecording ? stopRecording : startRecording}
      className={[
        "flex h-12 w-12 items-center justify-center rounded-2xl border transition",
        isRecording
          ? "border-red-400 bg-red-500/20 text-red-300"
          : "border-white/10 bg-white/5 text-white hover:bg-white/10",
      ].join(" ")}
    >
      {isRecording ? <Square size={18} /> : <Mic size={18} />}
    </button>
  );
}
