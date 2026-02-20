'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, User, Phone, Stethoscope, ArrowRight, CheckCircle2, Heart, Calendar } from 'lucide-react';
import styles from './signup.module.css';

export default function SignupPage() {
    const router = useRouter();
    const { signup } = useAuth();
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            await signup({
                name: form.name,
                email: form.email,
                phone: form.phone,
                password: form.password,
            });
            setSuccess(true);
            setTimeout(() => router.push('/doctors'), 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const updateField = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    if (success) {
        return (
            <div className={styles.page}>
                <div className={styles.successScreen}>
                    <div className={`${styles.successContent} animate-scale-in`}>
                        <div className={styles.successIcon}>
                            <CheckCircle2 size={64} />
                        </div>
                        <h2>Welcome to Shedula!</h2>
                        <p>Your account has been created successfully. Redirecting you to the dashboard...</p>
                        <div className={styles.successSpinner}>
                            <div className="spinner" style={{ borderTopColor: 'var(--accent)' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            {/* Left Panel — Hero */}
            <div className={styles.heroPanel}>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <div className={`${styles.heroLogo} animate-fade-in-down`}>
                        <Stethoscope size={32} />
                        <span>Shedula</span>
                    </div>

                    <div className={`${styles.heroText} animate-fade-in-up delay-2`}>
                        <h2>Join <span className={styles.heroAccent}>Thousands</span> of Happy Patients</h2>
                        <p>Create your free account and get access to world-class healthcare professionals.</p>
                    </div>

                    <div className={`${styles.stats} animate-fade-in-up delay-3`}>
                        <div className={styles.stat}>
                            <div className={styles.statIcon}><Heart size={20} /></div>
                            <div>
                                <h3>50,000+</h3>
                                <p>Happy Patients</p>
                            </div>
                        </div>
                        <div className={styles.stat}>
                            <div className={styles.statIcon}><Stethoscope size={20} /></div>
                            <div>
                                <h3>500+</h3>
                                <p>Verified Doctors</p>
                            </div>
                        </div>
                        <div className={styles.stat}>
                            <div className={styles.statIcon}><Calendar size={20} /></div>
                            <div>
                                <h3>100K+</h3>
                                <p>Appointments</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.blob1}></div>
                <div className={styles.blob2}></div>
            </div>

            {/* Right Panel — Form */}
            <div className={styles.formPanel}>
                <div className={`${styles.formContainer} animate-scale-in`}>
                    <div className={styles.formHeader}>
                        <h1>Create Account</h1>
                        <p>Fill in your details to get started</p>
                    </div>

                    {error && (
                        <div className={`${styles.alert} animate-fade-in`}>
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Full Name</label>
                            <div className={styles.inputWrapper}>
                                <User size={18} className={styles.inputIcon} />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={(e) => updateField('name', e.target.value)}
                                    className={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Email Address</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    value={form.email}
                                    onChange={(e) => updateField('email', e.target.value)}
                                    className={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Phone Number <span className={styles.optional}>(optional)</span></label>
                            <div className={styles.inputWrapper}>
                                <Phone size={18} className={styles.inputIcon} />
                                <input
                                    type="tel"
                                    placeholder="+1 234 567 890"
                                    value={form.phone}
                                    onChange={(e) => updateField('phone', e.target.value)}
                                    className={styles.input}
                                />
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Password</label>
                                <div className={styles.inputWrapper}>
                                    <Lock size={18} className={styles.inputIcon} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Min 6 chars"
                                        value={form.password}
                                        onChange={(e) => updateField('password', e.target.value)}
                                        className={styles.input}
                                        required
                                        minLength={6}
                                    />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Confirm</label>
                                <div className={styles.inputWrapper}>
                                    <Lock size={18} className={styles.inputIcon} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Re-enter"
                                        value={form.confirmPassword}
                                        onChange={(e) => updateField('confirmPassword', e.target.value)}
                                        className={styles.input}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className={styles.eyeBtn}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <label className={styles.terms}>
                            <input type="checkbox" required />
                            <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
                        </label>

                        <button type="submit" className={styles.submitBtn} disabled={loading}>
                            {loading ? (
                                <div className="spinner"></div>
                            ) : (
                                <>
                                    Create Account <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <p className={styles.loginPrompt}>
                        Already have an account? <Link href="/login" className={styles.loginLink}>Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
