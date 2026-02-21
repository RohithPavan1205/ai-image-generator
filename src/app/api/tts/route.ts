import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    if (!GOOGLE_API_KEY) {
      return NextResponse.json({ error: 'Server misconfiguration: GOOGLE_API_KEY not set' }, { status: 500 });
    }
    const body = await req.json();
    const { text, voice = 'Aoide', pace = 1.0, tone = '' } = body || {};
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Missing or invalid text' }, { status: 400 });
    }

    const client = new GoogleGenAI({ apiKey: GOOGLE_API_KEY });

    const result = await client.models.generate_content({
      model: 'gemini-2.5-flash-preview-tts',
      contents: [ { parts: [ { text } ] } ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } },
          // pace and tone would be model-dependent; include in text as style hints
        },
      },
    } as any);

    const part = result?.candidates?.[0]?.content?.parts?.find((p: any) => p?.inlineData?.data);
    const base64 = part?.inlineData?.data;
    const mimeType = part?.inlineData?.mimeType || 'audio/wav';
    if (!base64) {
      return NextResponse.json({ error: 'TTS did not return audio' }, { status: 502 });
    }
    const audioUrl = `data:${mimeType};base64,${base64}`;
    return NextResponse.json({ audioUrl });
  } catch (err: any) {
    const msg = err?.message || String(err);
    const status = err?.status || 500;
    return NextResponse.json({ error: 'TTS generation failed', details: msg }, { status });
  }
}
