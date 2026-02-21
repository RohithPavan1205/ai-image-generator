import { NextResponse } from 'next/server';

export async function GET() {
    const token = process.env.HF_API_KEY;

    return NextResponse.json({
        hasToken: !!token,
        tokenPrefix: token ? token.substring(0, 10) + '...' : 'none',
        tokenLength: token?.length || 0,
    });
}
