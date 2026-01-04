import React from 'react';
import { motion } from 'framer-motion';
import { ScanFace, Fingerprint, MapPin, ShieldCheck, PlayCircle } from 'lucide-react';
import FloatingCard from './FloatingCard';

const Hero = () => {
    return (
        <section style={{ padding: '8rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
            {/* Animated Background */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: -1 }}>
                <div className="animate-blob" style={{
                    position: 'absolute',
                    top: '0',
                    left: '20%',
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, rgba(0,0,0,0) 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)'
                }} />
                <div className="animate-blob animation-delay-2000" style={{
                    position: 'absolute',
                    top: '10%',
                    right: '20%',
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, rgba(0,0,0,0) 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)'
                }} />
                <div className="animate-blob animation-delay-4000" style={{
                    position: 'absolute',
                    bottom: '-10%',
                    left: '40%',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, rgba(0,0,0,0) 70%)',
                    borderRadius: '50%',
                    filter: 'blur(60px)'
                }} />
            </div>

            <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.35rem 1rem',
                        borderRadius: '9999px',
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#60a5fa',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '2rem',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}>
                        <span style={{ marginRight: '0.5rem' }}>✨</span> AI-Powered Workforce Management
                    </div>
                </motion.div>

                {/* Floating "Invention" Elements */}
                <div className="hidden-mobile">
                    <FloatingCard
                        icon={<ScanFace size={20} />}
                        label="Face ID Verified"
                        delay={0}
                        x="10%"
                        y="20%"
                        color="#60a5fa"
                    />
                    <FloatingCard
                        icon={<Fingerprint size={20} />}
                        label="Touch Secured"
                        delay={1.5}
                        x="75%"
                        y="25%"
                        color="#a78bfa"
                    />
                    <FloatingCard
                        icon={<MapPin size={20} />}
                        label="GPS: HQ-01"
                        delay={2.5}
                        x="15%"
                        y="60%"
                        color="#34d399"
                    />
                    <FloatingCard
                        icon={<ShieldCheck size={20} />}
                        label="Encrypted"
                        delay={1}
                        x="80%"
                        y="65%"
                        color="#f472b6"
                    />
                </div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    style={{
                        fontSize: '4.5rem',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        letterSpacing: '-0.02em',
                        background: 'linear-gradient(to bottom, #ffffff, #cbd5e1)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        position: 'relative',
                        zIndex: 10
                    }}>
                    Smart attendance with <br />
                    <span style={{
                        background: 'linear-gradient(to right, #60a5fa, #a78bfa, #60a5fa)',
                        backgroundSize: '200% auto',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        animation: 'gradientFlow 3s linear infinite'
                    }}>AI & biometric security</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{
                        fontSize: '1.25rem',
                        color: 'var(--color-text-secondary)',
                        marginBottom: '3rem',
                        lineHeight: '1.7',
                        maxWidth: '800px',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                    }}>
                    Timzi uses AI models to track attendance, biometric login for secure access,
                    and location-based verification to ensure your workforce data stays protected.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginBottom: '5rem' }}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        Get Started Free
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05, borderColor: '#60a5fa', boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-outline"
                        style={{
                            padding: '1rem 2.5rem',
                            fontSize: '1.1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            style={{ display: 'flex' }}
                        >
                            <PlayCircle size={20} fill="currentColor" style={{ opacity: 0.8 }} />
                        </motion.div>
                        Watch Demo
                    </motion.button>
                </motion.div>

                {/* Trusted By Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '3rem' }}>
                    <p style={{
                        color: '#64748b',
                        fontSize: '0.875rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '2rem',
                        fontWeight: '600'
                    }}>
                        Trusted by forward-thinking companies
                    </p>

                    <div style={{
                        overflow: 'hidden',
                        position: 'relative',
                        width: '100%',
                        maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
                    }}>
                        <div className="animate-scroll" style={{
                            display: 'flex',
                            gap: '4rem',
                            opacity: 0.6,
                            width: 'max-content',
                            paddingLeft: '4rem'
                        }}>
                            {/* Duplicate the list to create seamless infinite scroll */}
                            {[...['TechCorp', 'StartupXYZ', 'Enterprise Inc', 'GlobalHR'], ...['TechCorp', 'StartupXYZ', 'Enterprise Inc', 'GlobalHR'], ...['TechCorp', 'StartupXYZ', 'Enterprise Inc', 'GlobalHR']].map((brand, i) => (
                                <span key={i} style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', whiteSpace: 'nowrap' }}>{brand}</span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
