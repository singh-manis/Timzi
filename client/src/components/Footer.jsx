import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github } from 'lucide-react';

const FooterLink = ({ href, children }) => (
    <motion.a
        href={href}
        whileHover={{ x: 5, color: '#60a5fa' }}
        style={{
            display: 'block',
            marginBottom: '0.75rem',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            fontSize: '0.95rem',
            textDecoration: 'none',
            transition: 'color 0.2s'
        }}
    >
        {children}
    </motion.a>
);

const SocialIcon = ({ icon }) => (
    <motion.div
        whileHover={{ scale: 1.2, rotate: 10, color: '#fff' }}
        style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#94a3b8',
            cursor: 'pointer',
            border: '1px solid rgba(255, 255, 255, 0.1)'
        }}
    >
        {icon}
    </motion.div>
);

const Footer = () => {
    return (
        <footer style={{
            background: '#050912',
            borderTop: '1px solid #1f2937',
            paddingTop: '6rem',
            paddingBottom: '2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Glow */}
            <div style={{
                position: 'absolute',
                bottom: '-20%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '600px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '4rem',
                    marginBottom: '5rem'
                }}>

                    {/* Brand Column */}
                    <div style={{ maxWidth: '300px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '1.5rem',
                            marginBottom: '1.5rem',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                        }}>
                            T
                        </div>
                        <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', marginBottom: '2rem' }}>
                            AI-powered workforce management for the modern enterprise. Secure, scalable, and intelligent.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <SocialIcon icon={<Twitter size={18} />} />
                            <SocialIcon icon={<Linkedin size={18} />} />
                            <SocialIcon icon={<Github size={18} />} />
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 style={{ color: 'white', fontWeight: '700', marginBottom: '1.5rem' }}>Product</h4>
                        <FooterLink href="#features">Features</FooterLink>
                        <FooterLink href="#pricing">Pricing</FooterLink>
                        <FooterLink href="#">Integrations</FooterLink>
                        <FooterLink href="#">Changelog</FooterLink>
                    </div>

                    <div>
                        <h4 style={{ color: 'white', fontWeight: '700', marginBottom: '1.5rem' }}>Company</h4>
                        <FooterLink href="#">About</FooterLink>
                        <FooterLink href="#">Blog</FooterLink>
                        <FooterLink href="#">Careers</FooterLink>
                        <FooterLink href="#">Contact</FooterLink>
                    </div>

                    <div>
                        <h4 style={{ color: 'white', fontWeight: '700', marginBottom: '1.5rem' }}>Legal</h4>
                        <FooterLink href="#">Privacy Policy</FooterLink>
                        <FooterLink href="#">Terms of Service</FooterLink>
                        <FooterLink href="#">Security</FooterLink>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    paddingTop: '2rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    color: '#64748b',
                    fontSize: '0.9rem'
                }}>
                    <div>
                        &copy; 2026 Timzi. All rights reserved.
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
