import { NextResponse } from 'next/server';
import doctors from '@/data/doctors.json';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const specialty = searchParams.get('specialty');
    const search = searchParams.get('search');

    let result = [...doctors];

    if (specialty && specialty !== 'All') {
        result = result.filter((d) => d.specialty === specialty);
    }

    if (search) {
        const q = search.toLowerCase();
        result = result.filter(
            (d) =>
                d.name.toLowerCase().includes(q) ||
                d.specialty.toLowerCase().includes(q) ||
                d.location.toLowerCase().includes(q)
        );
    }

    return NextResponse.json({ doctors: result });
}
