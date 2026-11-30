import { API_URL } from "./config";

const TRANSCRIBE_URL = `${API_URL}/transcribe`;

function getSupportedMimeType() {
  const types = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
  ];

  return types.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

export async function recordAndTranscribe(
  onListeningChange?: (listening: boolean) => void
): Promise<string> {
  let stream: MediaStream | null = null;

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    const mimeType = getSupportedMimeType();

    const recorder = new MediaRecorder(
      stream,
      mimeType ? { mimeType } : undefined
    );

    const chunks: BlobPart[] = [];

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    onListeningChange?.(true);

    const recordingFinished = new Promise<Blob>((resolve, reject) => {
      recorder.onerror = () => {
        reject(new Error("Audio recording failed."));
      };

      recorder.onstop = () => {
        resolve(
          new Blob(chunks, {
            type: recorder.mimeType || "audio/webm",
          })
        );
      };
    });

    recorder.start();

    // V1: give the child three seconds to answer.
    await new Promise((resolve) => setTimeout(resolve, 3000));

    recorder.stop();

    const audioBlob = await recordingFinished;

    onListeningChange?.(false);

    const extension = recorder.mimeType.includes("mp4")
      ? "mp4"
      : "webm";

    const formData = new FormData();

    formData.append(
      "audio",
      audioBlob,
      `answer.${extension}`
    );

    const response = await fetch(TRANSCRIBE_URL, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Transcription request failed.");
    }

    const data = await response.json();

    return data.transcript.trim();
  } finally {
    onListeningChange?.(false);

    stream?.getTracks().forEach((track) => {
      track.stop();
    });
  }
}