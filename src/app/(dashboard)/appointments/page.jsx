'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Video, User, X, RefreshCw, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import styles from './appointments.module.css';

const tabs = [
    { key: 'all', label: 'All' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
];

export default function AppointmentsPage() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        fetchAppointments();
    }, [activeTab]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const params = activeTab !== 'all' ? `?status=${activeTab}` : '';
            const res = await fetch(`/api/appointments${params}`);
            const data = await res.json();
            setAppointments(data.appointments);
        } catch (err) {
            console.error('Failed to fetch:', err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'upcoming': return <Clock size={14} />;
            case 'completed': return <CheckCircle2 size={14} />;
            case 'cancelled': return <XCircle size={14} />;
            default: return <AlertCircle size={14} />;
        }
    };

    const getTypeIcon = (type) => {
        return type === 'Video Call' ? <Video size={16} /> : <User size={16} />;
    };

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const upcomingCount = appointments.filter((a) => a.status === 'upcoming').length;

    return (
        <div className={styles.page}>
            {/* Header */}
            <div className={`${styles.header} animate-fade-in`}>
                <div>
                    <h2>My Appointments</h2>
                    <p>Manage and track all your medical appointments</p>
                </div>
                {upcomingCount > 0 && (
                    <div className={styles.upcomingBadge}>
                        <Calendar size={16} />
                        <span>{upcomingCount} upcoming</span>
                    </div>
                )}
            </div>

            {/* Tabs */}
            <div className={`${styles.tabs} animate-fade-in delay-1`}>
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
                        onClick={() => setActiveTab(tab.key)}
                    >
                        {tab.label}
                        {tab.key !== 'all' && (
                            <span className={styles.tabCount}>
                                {appointments.filter((a) => tab.key === 'all' || a.status === tab.key).length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Appointments List */}
            {loading ? (
                <div className={styles.list}>
                    {[1, 2, 3].map((i) => (
                        <div key={i} className={styles.skeleton}>
                            <div className={styles.skeletonRow}>
                                <div className={styles.skeletonCircle}></div>
                                <div className={styles.skeletonLines}>
                                    <div className={styles.skeletonLine}></div>
                                    <div className={styles.skeletonLineShort}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : appointments.length === 0 ? (
                <div className={`${styles.empty} animate-fade-in`}>
                    <Calendar size={56} className={styles.emptyIcon} />
                    <h3>No Appointments</h3>
                    <p>You don&apos;t have any {activeTab !== 'all' ? activeTab : ''} appointments yet.</p>
                    <a href="/doctors" className={styles.emptyBtn}>
                        Find a Doctor
                    </a>
                </div>
            ) : (
                <div className={styles.list}>
                    {appointments.map((appt, index) => (
                        <div
                            key={appt.id}
                            className={`${styles.card} animate-fade-in-up`}
                            style={{ animationDelay: `${index * 0.08}s` }}
                        >
                            <div className={styles.cardLeft}>
                                <div className={styles.avatarSection}>
                                    <img
                                        src={appt.avatar}
                                        alt={appt.doctorName}
                                        className={styles.avatar}
                                    />
                                    <div className={styles.typeBadge}>
                                        {getTypeIcon(appt.type)}
                                    </div>
                                </div>
                                <div className={styles.info}>
                                    <h3 className={styles.doctorName}>{appt.doctorName}</h3>
                                    <span className={styles.specialty}>{appt.specialty}</span>
                                    <div className={styles.meta}>
                                        <span className={styles.metaItem}>
                                            <Calendar size={14} />
                                            {formatDate(appt.date)}
                                        </span>
                                        <span className={styles.metaItem}>
                                            <Clock size={14} />
                                            {appt.time}
                                        </span>
                                        <span className={styles.metaItem}>
                                            {getTypeIcon(appt.type)}
                                            {appt.type}
                                        </span>
                                    </div>
                                    {appt.notes && (
                                        <p className={styles.notes}>{appt.notes}</p>
                                    )}
                                </div>
                            </div>

                            <div className={styles.cardRight}>
                                <span className={`${styles.statusBadge} ${styles[appt.status]}`}>
                                    {getStatusIcon(appt.status)}
                                    {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                                </span>

                                {appt.status === 'upcoming' && (
                                    <div className={styles.actions}>
                                        <button className={styles.rescheduleBtn}>
                                            <RefreshCw size={15} /> Reschedule
                                        </button>
                                        <button className={styles.cancelBtn}>
                                            <X size={15} /> Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
