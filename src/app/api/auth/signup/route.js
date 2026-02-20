import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { name, email, phone, password } = await request.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: 'Name, email, and password are required' },
                { status: 400 }
            );
        }

        // Mock: simulate user creation
        const newUser = {
            id: Date.now(),
            name,
            email,
            phone: phone || null,
            avatar: null,
        };

        return NextResponse.json(
            { user: newUser, message: 'Account created successfully' },
            { status: 201 }
        );
    } catch {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
