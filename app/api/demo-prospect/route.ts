import { NextRequest } from "next/server";
import { getProspect, sampleProspects } from "@/lib/sampleProspects";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Streams a fake research timeline as text/event-stream so the hero feels
// like a real spell being cast. Total runtime ~3 seconds.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const id: string = body?.id ?? sampleProspects[0].id;
  const payload = getProspect(id) ?? sampleProspects[0];

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
        );
      };
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

      send("start", { id: payload.id });
      await wait(220);

      send("prospect", payload.prospect);
      await wait(420);

      send("company", payload.company);
      await wait(420);

      send("market", payload.market);
      await wait(380);

      // Stream the ACI reasoning line by line
      send("reasoning-start", {});
      for (const line of payload.reasoning) {
        await wait(380);
        send("reasoning-line", { line });
      }

      await wait(300);
      send("email", payload.email);
      await wait(220);
      send("score", { score: payload.email.score });
      send("done", {});
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
