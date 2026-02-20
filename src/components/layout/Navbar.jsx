'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Search, ChevronDown, LogOut, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { user, logout } = useAuth();
    const pathname = usePathname();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClick(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const getPageTitle = () => {
        if (pathname.includes('/doctors')) return 'Find Doctors';
        if (pathname.includes('/appointments')) return 'My Appointments';
        return 'Dashboard';
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.left}>
                <h1 className={styles.pageTitle}>{getPageTitle()}</h1>
            </div>
            <div className={styles.right}>
                <div className={styles.searchBox}>
                    <Search size={18} />
                    <input type="text" placeholder="Search..." className={styles.searchInput} />
                </div>
                <button className={styles.iconBtn}>
                    <Bell size={20} />
                    <span className={styles.notifDot}></span>
                </button>
                <div className={styles.userMenu} ref={dropdownRef}>
                    <button
                        className={styles.userBtn}
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                        <div className={styles.avatar}>
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <span className={styles.userName}>{user?.name || 'User'}</span>
                        <ChevronDown size={16} className={`${styles.chevron} ${dropdownOpen ? styles.chevronOpen : ''}`} />
                    </button>
                    {dropdownOpen && (
                        <div className={`${styles.dropdown} animate-fade-in-down`}>
                            <div className={styles.dropdownHeader}>
                                <p className={styles.dropdownName}>{user?.name}</p>
                                <p className={styles.dropdownEmail}>{user?.email}</p>
                            </div>
                            <div className={styles.dropdownDivider}></div>
                            <Link href="/doctors" className={styles.dropdownItem}>
                                <User size={16} /> Profile
                            </Link>
                            <button className={styles.dropdownItem} onClick={logout}>
                                <LogOut size={16} /> Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
