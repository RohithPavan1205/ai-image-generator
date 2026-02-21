import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';

export async function GET(_req: NextRequest, { params }: { params: { name: string } }) {
  try {
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    if (!GOOGLE_API_KEY) {
      return NextResponse.json({ error: 'Server misconfiguration: GOOGLE_API_KEY not set' }, { status: 500 });
    }

    const name = decodeURIComponent(params.name);
    const client = new GoogleGenAI({ apiKey: GOOGLE_API_KEY });
    const op = await client.operations.get({ name } as any);

    // Expect op.done boolean; when true, include response.videos[0].uri
    return NextResponse.json(op);
  } catch (err: any) {
    const msg = err?.message || String(err);
    const status = err?.status || 500;
    return NextResponse.json({ error: 'Failed to get operation status', details: msg }, { status });
  }
}
