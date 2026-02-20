'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function HomePage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (user) {
                router.replace('/doctors');
            } else {
                router.replace('/login');
            }
        }
    }, [user, loading, router]);

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            background: 'var(--bg)',
        }}>
            <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }}></div>
        </div>
    );
}
