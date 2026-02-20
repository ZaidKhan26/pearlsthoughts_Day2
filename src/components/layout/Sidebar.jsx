'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
    LayoutDashboard,
    Stethoscope,
    CalendarCheck,
    MessageSquare,
    Settings,
    LogOut,
    Heart,
    ChevronLeft,
} from 'lucide-react';
import { useState } from 'react';
import styles from './Sidebar.module.css';

const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/doctors', badge: null },
    { label: 'Doctors', icon: Stethoscope, href: '/doctors', badge: null },
    { label: 'Appointments', icon: CalendarCheck, href: '/appointments', badge: '3' },
    { label: 'Messages', icon: MessageSquare, href: '/doctors', badge: '5' },
    { label: 'Health Records', icon: Heart, href: '/doctors', badge: null },
];

const bottomItems = [
    { label: 'Settings', icon: Settings, href: '/doctors' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
            {/* Logo */}
            <div className={styles.logoSection}>
                <Link href="/doctors" className={styles.logo}>
                    <div className={styles.logoIcon}>
                        <Stethoscope size={collapsed ? 22 : 24} />
                    </div>
                    {!collapsed && <span className={styles.logoText}>Shedula</span>}
                </Link>
                <button
                    className={styles.collapseBtn}
                    onClick={() => setCollapsed(!collapsed)}
                    title={collapsed ? 'Expand' : 'Collapse'}
                >
                    <ChevronLeft size={18} className={collapsed ? styles.rotated : ''} />
                </button>
            </div>

            {/* Navigation */}
            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    {navItems.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.label === 'Doctors' && pathname === '/doctors') ||
                            (item.label === 'Appointments' && pathname === '/appointments');
                        return (
                            <li key={item.label}>
                                <Link
                                    href={item.href}
                                    className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                                    title={collapsed ? item.label : undefined}
                                >
                                    <item.icon size={20} />
                                    {!collapsed && <span>{item.label}</span>}
                                    {!collapsed && item.badge && (
                                        <span className={styles.badge}>{item.badge}</span>
                                    )}
                                    {isActive && <span className={styles.activeIndicator}></span>}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Bottom */}
            <div className={styles.bottom}>
                {bottomItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={styles.navItem}
                        title={collapsed ? item.label : undefined}
                    >
                        <item.icon size={20} />
                        {!collapsed && <span>{item.label}</span>}
                    </Link>
                ))}
                <button
                    className={`${styles.navItem} ${styles.logoutBtn}`}
                    onClick={handleLogout}
                    title={collapsed ? 'Sign Out' : undefined}
                >
                    <LogOut size={20} />
                    {!collapsed && <span>Sign Out</span>}
                </button>
            </div>
        </aside>
    );
}
