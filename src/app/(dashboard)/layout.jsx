'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import styles from './dashboard.module.css';

export default function DashboardLayout({ children }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className={styles.loadingScreen}>
                <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }}></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className={styles.layout}>
            <Sidebar />
            <div className={styles.main}>
                <Navbar />
                <main className={styles.content}>
                    {children}
                </main>
            </div>
        </div>
    );
}
