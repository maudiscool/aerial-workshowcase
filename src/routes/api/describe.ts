import { createFileRoute } from "@tanstack/react-router";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";

const INSTRUCTIONS = `You are the copywriter for Maud Preseun, a cinematic aerial drone cinematographer.
Turn the visitor's rough notes into a polished portfolio project description.
Format exactly:
Line 1: a short evocative project title (2-4 words), no quotes or markdown.
Line 2: location and year if known, e.g. "Reynisfjara, Iceland · 2026" (or "Location to confirm").
Then a blank line and 2 short paragraphs (120-180 words total) of cinematic, sensory, confident prose about the light, the landscape and the aerial perspective.
Then a blank line and one line starting "Shot on:" summarising gear/format if mentioned, otherwise omit it.
Never invent client names, awards or numbers that are not in the notes. Plain text only.`;

export const Route = createFileRoute("/api/describe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => null)) as { notes?: unknown } | null;
        const notes = typeof body?.notes === "string" ? body.notes.trim().slice(0, 12000) : "";
        if (notes.length < 10) return new Response("Please describe your project in a bit more detail.", { status: 400 });

        try {
          const stream = await streamResponse({
            model: "openai/gpt-6.1-sol",
            instructions: INSTRUCTIONS,
            input: [{ role: "user", content: notes }],
          });
          const enc = new TextEncoder();
          const out = new ReadableStream<Uint8Array>({
            async start(controller) {
              try {
                for await (const ev of stream) {
                  if (ev.type === "response.output_text.delta") controller.enqueue(enc.encode(ev.delta));
                }
              } catch (e) {
                console.error(e);
                controller.enqueue(enc.encode("\n\n[The description was interrupted. Please try again.]"));
              }
              controller.close();
            },
          });
          return new Response(out, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
        } catch (e) {
          console.error(e);
          const msg = e instanceof GatewayError && e.httpStatus === 429
            ? "Too many requests right now. Please try again in a minute."
            : e instanceof GatewayError && e.httpStatus === 402
              ? "The AI writer is temporarily unavailable."
              : "Something went wrong writing your description. Please try again.";
          return new Response(msg, { status: 503 });
        }
      },
    },
  },
});
