import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';

// Map aspect ratio string to width/height commonly used by diffusion models
function aspectToSize(aspect: string): { width: number; height: number } {
  switch (aspect) {
    case '16:9':
      return { width: 1024, height: 576 };
    case '9:16':
      return { width: 576, height: 1024 };
    case '4:5':
      return { width: 832, height: 1040 };
    case '1:1':
    default:
      return { width: 768, height: 768 };
  }
}

// In-memory rate limiter (simple per-IP sliding window)
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // per IP per minute
type Hit = { ts: number };
const globalAny: any = globalThis as any;
if (!globalAny.__rateLimiter) {
  globalAny.__rateLimiter = new Map<string, Hit[]>();
}
const rateMap: Map<string, Hit[]> = globalAny.__rateLimiter;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = rateMap.get(ip) || [];
  const recent = hits.filter(h => now - h.ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) return true;
  recent.push({ ts: now });
  rateMap.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Rate limit exceeded. Please wait before generating more images.' }, { status: 429 });
    }

    const body = await req.json();
    const { prompt, model, width, height, aspectRatio, count, numVariants, provider = 'pollinations' } = body;
    const referenceImages: string[] = Array.isArray(body?.referenceImages) ? body.referenceImages : [];

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Missing or invalid prompt' }, { status: 400 });
    }

    let finalWidth = width;
    let finalHeight = height;

    if (aspectRatio) {
      const size = aspectToSize(aspectRatio);
      finalWidth = size.width;
      finalHeight = size.height;
    }

    if (!finalWidth) finalWidth = 512;
    if (!finalHeight) finalHeight = 512;

    const results: Array<{ id: string; url: string }> = [];
    const numImages = Math.min(Math.max(1, Number(numVariants ?? count ?? 1)), 4);

    // Default provider: Pollinations (no API key required)
    if (provider === 'pollinations') {
      for (let i = 0; i < numImages; i++) {
        try {
          const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${finalWidth}&height=${finalHeight}&nologo=true`;
          const response = await fetch(url);
          if (!response.ok) {
            return NextResponse.json({ error: 'Generation failed at provider', status: response.status }, { status: 502 });
          }
          const arrayBuffer = await response.arrayBuffer();
          const base64 = Buffer.from(arrayBuffer).toString('base64');
          const dataUrl = `data:image/jpeg;base64,${base64}`;
          results.push({ id: `${Date.now()}-${i}`, url: dataUrl });
        } catch (err: any) {
          console.error('Pollinations error:', err);
          return NextResponse.json({ error: 'Generation failed at provider', details: err?.message }, { status: 502 });
        }
      }
      return NextResponse.json({ images: results });
    }

    // Google AI Studio Images API provider (Nano Banana) via SDK
    if (provider === 'google') {
      const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
      if (!GOOGLE_API_KEY) {
        return NextResponse.json({ error: 'Server misconfiguration: GOOGLE_API_KEY not set' }, { status: 500 });
      }

      const googleModel = model || 'gemini-2.5-flash-image';
      const client = new GoogleGenAI({ apiKey: GOOGLE_API_KEY });

      for (let i = 0; i < numImages; i++) {
        try {
          // Build parts: reference images first (if any), then prompt text
          const parts: any[] = [];
          if (referenceImages.length > 0) {
            for (const dataUrl of referenceImages.slice(0, 14)) {
              try {
                const match = /^data:(.*?);base64,(.*)$/.exec(dataUrl);
                if (!match) continue;
                const mimeType = match[1] || 'image/png';
                const data = match[2];
                parts.push({ inlineData: { data, mimeType } });
              } catch {}
            }
          }
          parts.push({ text: prompt });

          const result = await client.models.generate_content({
            model: googleModel,
            contents: [ { role: 'user', parts } ],
          });
          const responseParts = result?.candidates?.[0]?.content?.parts || [];
          let base64: string | undefined;
          for (const p of responseParts) {
            if (p?.inlineData?.data) {
              base64 = p.inlineData.data;
              break;
            }
            // Some SDK versions may return snake_case
            if ((p as any)?.inline_data?.data) {
              base64 = (p as any).inline_data.data;
              break;
            }
          }

          if (!base64) {
            return NextResponse.json({ error: 'Provider did not return an image' }, { status: 502 });
          }

          const dataUrl = `data:image/png;base64,${base64}`;
          results.push({ id: `${Date.now()}-${i}`, url: dataUrl });
        } catch (err: any) {
          const message = String(err?.message || err || 'Unknown error');
          const is429 = err?.status === 429 || message.includes('429') || message.includes('Too Many Requests') || message.includes('quota');
          if (is429) {
            // If references are provided, do not fallback silently—inform the user to preserve intent
            if (referenceImages.length > 0) {
              return NextResponse.json({
                error: 'Google quota exceeded; reference images require the Nano Banana provider.',
                details: 'Reduce variants, wait a minute, or switch to Free (No API) without references.'
              }, { status: 429 });
            }
            try {
              const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${finalWidth}&height=${finalHeight}&nologo=true`;
              const resp = await fetch(url);
              if (!resp.ok) {
                const txt = await resp.text();
                return NextResponse.json({ error: 'Fallback provider failed', status: resp.status, details: txt }, { status: 502 });
              }
              const buf = await resp.arrayBuffer();
              const b64 = Buffer.from(buf).toString('base64');
              const dataUrl = `data:image/jpeg;base64,${b64}`;
              results.push({ id: `${Date.now()}-${i}`, url: dataUrl });
              continue;
            } catch (fallbackErr: any) {
              console.error('Google 429 and fallback failed:', fallbackErr);
              return NextResponse.json({ error: 'Generation failed (quota) and fallback failed', details: fallbackErr?.message }, { status: 502 });
            }
          }
          console.error('Google Images SDK error:', err);
          return NextResponse.json({ error: 'Generation failed at provider', details: message }, { status: 502 });
        }
      }
      return NextResponse.json({ images: results });
    }

    // Hugging Face provider removed per project configuration

    return NextResponse.json({ error: 'Unsupported provider', provider }, { status: 400 });
  } catch (err: any) {
    console.error('Unexpected error:', err);
    return NextResponse.json({ error: 'Unexpected server error', details: err?.message }, { status: 500 });
  }
}
