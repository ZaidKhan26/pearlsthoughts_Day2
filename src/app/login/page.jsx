'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, Stethoscope, ArrowRight, Shield, Clock, Users } from 'lucide-react';
import styles from './login.module.css';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(form.email, form.password);
            router.push('/doctors');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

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
                        <h2>Your Health, <br /><span className={styles.heroAccent}>Our Priority</span></h2>
                        <p>Schedule appointments with top specialists in seconds. Your wellness journey starts here.</p>
                    </div>

                    <div className={`${styles.features} animate-fade-in-up delay-3`}>
                        <div className={styles.feature}>
                            <div className={styles.featureIcon}><Shield size={20} /></div>
                            <div>
                                <h4>Secure & Private</h4>
                                <p>HIPAA-compliant platform</p>
                            </div>
                        </div>
                        <div className={styles.feature}>
                            <div className={styles.featureIcon}><Clock size={20} /></div>
                            <div>
                                <h4>Instant Booking</h4>
                                <p>No wait times, ever</p>
                            </div>
                        </div>
                        <div className={styles.feature}>
                            <div className={styles.featureIcon}><Users size={20} /></div>
                            <div>
                                <h4>500+ Specialists</h4>
                                <p>All verified experts</p>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial */}
                    <div className={`${styles.testimonial} animate-fade-in-up delay-4`}>
                        <p>&ldquo;Shedula made it incredibly easy to find and book an appointment with my cardiologist. Highly recommend!&rdquo;</p>
                        <div className={styles.testimonialAuthor}>
                            <div className={styles.testimonialAvatar}>M</div>
                            <div>
                                <strong>Maria Johnson</strong>
                                <span>Patient</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background decorations */}
                <div className={styles.blob1}></div>
                <div className={styles.blob2}></div>
                <div className={styles.blob3}></div>
            </div>

            {/* Right Panel — Form */}
            <div className={styles.formPanel}>
                <div className={`${styles.formContainer} animate-scale-in`}>
                    <div className={styles.formHeader}>
                        <h1>Welcome Back</h1>
                        <p>Sign in to continue to your dashboard</p>
                    </div>

                    {error && (
                        <div className={`${styles.alert} animate-fade-in`}>
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Email Address</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Password</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    className={styles.input}
                                    required
                                />
                                <button
                                    type="button"
                                    className={styles.eyeBtn}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className={styles.options}>
                            <label className={styles.checkbox}>
                                <input type="checkbox" />
                                <span className={styles.checkmark}></span>
                                Remember me
                            </label>
                            <a href="#" className={styles.forgotLink}>Forgot password?</a>
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={loading}>
                            {loading ? (
                                <div className="spinner"></div>
                            ) : (
                                <>
                                    Sign In <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span>or continue with</span>
                    </div>

                    <div className={styles.socialBtns}>
                        <button className={styles.socialBtn}>
                            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.76h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                            Google
                        </button>
                        <button className={styles.socialBtn}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>
                            Apple
                        </button>
                    </div>

                    <p className={styles.signupPrompt}>
                        Don&apos;t have an account? <Link href="/signup" className={styles.signupLink}>Create one</Link>
                    </p>

                    {/* Demo credentials hint */}
                    <div className={styles.demoHint}>
                        <p>🧪 Demo: <strong>john@example.com</strong> / <strong>password123</strong></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
