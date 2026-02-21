import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';

function parseDataUrl(dataUrl: string | undefined | null) {
  if (!dataUrl) return undefined;
  const match = /^data:(.*?);base64,(.*)$/.exec(dataUrl);
  if (!match) return undefined;
  return { base64: match[2], mimeType: match[1] } as { base64: string; mimeType: string };
}

export async function POST(req: NextRequest) {
  try {
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    if (!GOOGLE_API_KEY) {
      return NextResponse.json({ error: 'Server misconfiguration: GOOGLE_API_KEY not set' }, { status: 500 });
    }

    const body = await req.json();
    const {
      prompt,
      startImage, // data URL
      endImage,   // data URL
      aspectRatio = '16:9',
      nativeAudio = true,
      model = 'veo-3.1-generate-preview',
    } = body || {};

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Missing or invalid prompt' }, { status: 400 });
    }

    const startParsed = parseDataUrl(startImage);
    const endParsed = parseDataUrl(endImage);

    // Diagnostics (safe, no base64 exposure)
    const diagnostics = {
      startMime: startParsed?.mimeType,
      startBase64Len: startParsed?.base64.length,
      hasEndFrame: !!endParsed,
      endMime: endParsed?.mimeType,
      endBase64Len: endParsed?.base64?.length,
      aspectRatio,
      nativeAudio,
    };
    console.log('[Veo start diagnostics]', diagnostics);

    if (!startParsed) {
      return NextResponse.json({ error: 'Start frame is required for Veo video generation' }, { status: 400 });
    }

    const client = new GoogleGenAI({ apiKey: GOOGLE_API_KEY });
    const anyClient: any = client as any;

    const payload = {
      model,
      prompt,
      image: { bytesBase64Encoded: startParsed.base64, mimeType: startParsed.mimeType },
      config: {
        ...(endParsed ? { lastFrame: { bytesBase64Encoded: endParsed.base64, mimeType: endParsed.mimeType } } : {}),
        durationSeconds: 8,
        aspectRatio: aspectRatio,
        videoOptions: { generateAudio: Boolean(nativeAudio) },
      },
    } as any;

    const callPrimary = async (payload: any) => {
      if (typeof anyClient?.models?.generateVideos === 'function') {
        return await anyClient.models.generateVideos(payload);
      } else if (typeof anyClient?.models?.generate_videos === 'function') {
        return await anyClient.models.generate_videos(payload);
      }
      return null;
    };

    // Shape A: flat image
    const shapeA = {
      model,
      prompt,
      image: { bytesBase64Encoded: startParsed.base64, mimeType: startParsed.mimeType },
      config: {
        ...(endParsed ? { lastFrame: { bytesBase64Encoded: endParsed.base64, mimeType: endParsed.mimeType } } : {}),
        durationSeconds: 8,
        aspectRatio,
        videoOptions: { generateAudio: Boolean(nativeAudio) },
      },
    } as any;

    // Shape B: nested image.image
    const shapeB = {
      model,
      prompt,
      image: { image: { bytesBase64Encoded: startParsed.base64, mimeType: startParsed.mimeType } },
      config: {
        ...(endParsed ? { lastFrame: { image: { bytesBase64Encoded: endParsed.base64, mimeType: endParsed.mimeType } } } : {}),
        durationSeconds: 8,
        aspectRatio,
        videoOptions: { generateAudio: Boolean(nativeAudio) },
      },
    } as any;

    let operation: any = null;
    let attemptedShape: string | undefined;

    // Try Shape A
    try {
      operation = await callPrimary(shapeA);
      attemptedShape = 'A (flat image)';
    } catch (e: any) {
      operation = { error: e };
      attemptedShape = 'A (flat image) - error';
    }

    // If Shape A failed with 400 about image struct, try Shape B
    if ((operation as any)?.error && typeof (operation as any).error === 'object' && ((operation as any).error?.status === 400 || String((operation as any).error).includes('bytesBase64Encoded'))) {
      try {
        operation = await callPrimary(shapeB);
        attemptedShape = 'B (nested image.image)';
      } catch (e2: any) {
        operation = { error: e2 };
        attemptedShape = 'B (nested image.image) - error';
      }
    }

    // Use REST directly for Veo 3.1
    const restPayload = {
      prompt,
      image: {
        bytesBase64Encoded: startParsed.base64,
        mimeType: startParsed.mimeType,
      },
      config: {
        ...(endParsed
          ? {
              lastFrame: {
                bytesBase64Encoded: endParsed.base64,
                mimeType: endParsed.mimeType,
              },
            }
          : undefined),
        durationSeconds: 8,
        aspectRatio: aspectRatio.replace(':', '_'), // REST expects underscores
        videoOptions: { generateAudio: Boolean(nativeAudio) },
      },
    };
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateVideos?key=${GOOGLE_API_KEY}`;
    // Log safe payload shape for debugging (no base64 exposure)
    console.log('[Veo REST payload shape]', {
      model,
      prompt: prompt.slice(0, 40) + '...',
      imageFields: { hasBytesBase64Encoded: !!restPayload.image?.bytesBase64Encoded, mimeType: restPayload.image?.mimeType },
      configFields: {
        hasLastFrame: !!restPayload.config?.lastFrame,
        durationSeconds: restPayload.config?.durationSeconds,
        aspectRatio: restPayload.config?.aspectRatio,
        generateAudio: restPayload.config?.videoOptions?.generateAudio,
      },
    });
    try {
      const restRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(restPayload),
      });
      if (restRes.ok) {
        const restOp = await restRes.json();
        operation = restOp;
        attemptedShape = 'REST (flat image)';
      } else {
        const restErr = await restRes.json().catch(() => ({}));
        operation = { error: restErr, status: restRes.status };
        attemptedShape = 'REST - error';
      }
    } catch (e3: any) {
      operation = { error: e3 };
      attemptedShape = 'REST - network error';
    }

    if (!operation) {
      return NextResponse.json({
        error: 'Video generation method not found in @google/genai',
        details: 'No models.generateVideos or models.generate_videos present in this version',
      }, { status: 500 });
    }

    
    const name: string | undefined = (operation as any)?.name;
    if (!name) {
      // Include REST status if available
      const restStatus = (operation as any)?.status;
      return NextResponse.json({
        error: 'Video operation did not return a name',
        details: { error: operation, attemptedShape, diagnostics, restStatus },
      }, { status: 502 });
    }

    return NextResponse.json({ name });
  } catch (err: any) {
    const msg = err?.message || String(err);
    const status = err?.status || 500;
    return NextResponse.json({ error: 'Failed to start video generation', details: msg }, { status });
  }
}
