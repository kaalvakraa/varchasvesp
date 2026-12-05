import { CircuitBreaker, withTimeout } from "../lib/resilience.js";

type VoiceNote = { name: string; contentType: string; data: Buffer };
interface Transcriber {
  read(file: VoiceNote): Promise<string | null>;
}

const manual: Transcriber = { async read() { return null; } };

class OpenAiTranscriber implements Transcriber {
  private readonly breaker = new CircuitBreaker(2, 60_000, 2);
  constructor(private readonly apiKey: string, private readonly model: string) {}

  async read(file: VoiceNote) {
    if (!file.contentType.startsWith("audio/") || !this.breaker.enter()) return null;
    let available = false;
    try {
      return await withTimeout(async (signal) => {
        const form = new FormData();
        form.set("file", new Blob([Uint8Array.from(file.data)], { type: file.contentType }), file.name);
        form.set("model", this.model);
        const response = await fetch("https://api.openai.com/v1/audio/transcriptions",
          { method: "POST", headers: { authorization: `Bearer ${this.apiKey}` }, body: form, signal });
        if (!response.ok) return null;
        const payload = await response.json() as { text?: string };
        available = true;
        return payload.text?.trim().slice(0, 2000) || null;
      }, 12_000);
    } catch {
      return null;
    } finally {
      this.breaker.finish(available);
    }
  }
}

const key = process.env.OPENAI_AUDIO_TRANSCRIPTION_KEY;
export const transcriber: Transcriber = key && process.env.DEMO_OPEN !== "true"
  ? new OpenAiTranscriber(key, process.env.OPENAI_AUDIO_TRANSCRIPTION_MODEL || "gpt-4o-mini-transcribe")
  : manual;
