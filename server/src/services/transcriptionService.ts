import { openai } from "../config/openai.js";
import { toFile } from "openai";

export async function transcribeAudio(
  buffer: Buffer,
  filename: string,
  mimeType: string
): Promise<string> {
  const audioFile = await toFile(buffer, filename, {
    type: mimeType,
  });

  const transcription = await openai.audio.transcriptions.create({
    file: audioFile,
    model: "gpt-4o-mini-transcribe",
    language: "en",
  });

  return transcription.text.trim();
}