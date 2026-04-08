// import { useEffect, useRef, useState } from "react";
// import {
//   createRealtimeSocket,
//   type RealtimeServerMessage,
// } from "../services/realtime";

// export function useRealtimeVoice() {
//   const [connected, setConnected] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [transcript, setTranscript] = useState("");
//   const [assistantText, setAssistantText] = useState("");
//   const [assistantAudioUrl, setAssistantAudioUrl] = useState<string | null>(
//     null,
//   );
//   const [error, setError] = useState<string | null>(null);

//   const socketRef = useRef<WebSocket | null>(null);
//   const recorderRef = useRef<MediaRecorder | null>(null);
//   const streamRef = useRef<MediaStream | null>(null);
//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   const manualCloseRef = useRef(false);

//   useEffect(() => {
//     const socket = createRealtimeSocket((msg: RealtimeServerMessage) => {
//       if (msg.type === "final_transcript") {
//         setTranscript(msg.text);
//         setAssistantText("");
//         setAssistantAudioUrl(null);
//       } else if (msg.type === "assistant_text_chunk") {
//         setAssistantText((prev) => prev + msg.text);
//       } else if (msg.type === "audio_ready") {
//         const fullUrl = `http://127.0.0.1:8000${msg.audio_url}`;
//         setAssistantAudioUrl(fullUrl);

//         if (msg.text) {
//           setAssistantText(msg.text);
//         }

//         if (audioRef.current) {
//           audioRef.current.src = fullUrl;
//           audioRef.current.play().catch((err) => {
//             console.error("Audio autoplay failed:", err);
//           });
//         }
//       } else if (msg.type === "error") {
//         setError(msg.message);
//       }
//     });

//     socket.onopen = () => {
//       setConnected(true);
//       setError(null);
//     };

//     socket.onclose = () => {
//       setConnected(false);
//       if (!manualCloseRef.current) {
//         setError("Realtime socket disconnected.");
//       }
//     };

//     socket.onerror = () => {
//       setError("Realtime socket error.");
//     };

//     socketRef.current = socket;

//     return () => {
//       manualCloseRef.current = true;
//       socket.close();
//     };
//   }, []);

//   const startListening = async () => {
//     setError(null);
//     setTranscript("");
//     setAssistantText("");
//     setAssistantAudioUrl(null);

//     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//     streamRef.current = stream;

//     const recorder = new MediaRecorder(stream, {
//       mimeType: "audio/webm",
//     });

//     recorder.ondataavailable = async (event) => {
//       if (
//         event.data.size > 0 &&
//         socketRef.current?.readyState === WebSocket.OPEN
//       ) {
//         const buffer = await event.data.arrayBuffer();
//         socketRef.current.send(buffer);
//       }
//     };

//     recorder.start(250);
//     recorderRef.current = recorder;
//     setListening(true);
//   };

//   const stopListening = () => {
//     if (recorderRef.current && recorderRef.current.state !== "inactive") {
//       recorderRef.current.stop();
//     }

//     streamRef.current?.getTracks().forEach((track) => track.stop());

//     if (socketRef.current?.readyState === WebSocket.OPEN) {
//       socketRef.current.send(JSON.stringify({ type: "commit" }));
//     }

//     setListening(false);
//   };

//   return {
//     connected,
//     listening,
//     transcript,
//     assistantText,
//     assistantAudioUrl,
//     error,
//     audioRef,
//     startListening,
//     stopListening,
//   };
// }
