import { NextResponse } from 'next/server';
import appointments from '@/data/appointments.json';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let result = [...appointments];

    if (status && status !== 'all') {
        result = result.filter((a) => a.status === status);
    }

    return NextResponse.json({ appointments: result });
}
