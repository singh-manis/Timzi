import React, { useRef, useState } from 'react';
import { 
  ScanFace, 
  MapPin, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Briefcase 
} from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ feature, index }) => {
    const divRef = useRef(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e) => {
        if (!divRef.current) return;
        const div = divRef.current;
        const rect = div.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleFocus = () => {
        setIsFocused(true);
        setOpacity(1);
    };

    const handleBlur = () => {
        setIsFocused(false);
        setOpacity(0);
    };

    return (
        <motion.div
            ref={divRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleFocus}
            onMouseLeave={handleBlur}
            style={{
                background: 'rgba(31, 41, 55, 0.3)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '1.25rem',
                padding: '2.5rem',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default'
            }}
        >
            <div
                style={{
                    pointerEvents: 'none',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.1), transparent 40%)`,
                    opacity: opacity,
                    transition: 'opacity 0.3s ease',
                    zIndex: 0
                }}
            />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(30, 41, 59, 0.3))',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    border: '1px solid rgba(59, 130, 246, 0.2)'
                }}>
                    {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: 'white' }}>{feature.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7', fontSize: '1.05rem' }}>{feature.desc}</p>
            </div>
        </motion.div>
    );
};

const Features = () => {
  const features = [
    {
      title: "AI Attendance Tracking",
      desc: "Our AI model intelligently tracks attendance patterns, detects anomalies, and automates time logging with machine learning accuracy.",
      icon: <ScanFace size={32} color="#60a5fa" />
    },
    {
      title: "Biometric Login",
      desc: "Secure authentication using fingerprint, facial recognition, and other biometric methods for fraud-proof employee verification.",
      icon: <ShieldCheck size={32} color="#60a5fa" />
    },
    {
      title: "Location-Based Attendance",
      desc: "Geo-fencing and GPS tracking ensure employees clock in only from authorized locations with real-time verification.",
      icon: <MapPin size={32} color="#60a5fa" />
    },
    {
      title: "High-Level Security",
      desc: "Enterprise-grade encryption, role-based access control, and secure data isolation to keep your workforce records safe.",
      icon: <Zap size={32} color="#60a5fa" />
    },
    {
      title: "Employee Lifecycle",
      desc: "Manage onboarding to offboarding with automated workflows and document handling across the entire employee journey.",
      icon: <Briefcase size={32} color="#60a5fa" />
    },
    {
      title: "Analytics & Reports",
      desc: "Powerful insights into workforce productivity, attendance patterns, and HR metrics with AI-driven recommendations.",
      icon: <BarChart3 size={32} color="#60a5fa" />
    }
  ];

  return (
    <section id="features" style={{ padding: '8rem 0', background: '#0b101e' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', maxWidth: '700px', margin: '0 auto 5rem' }}>
          <div style={{ 
            display: 'inline-block', 
            marginBottom: '1rem', 
            color: '#a78bfa', 
            textTransform: 'uppercase', 
            letterSpacing: '0.1em', 
            fontSize: '0.875rem', 
            fontWeight: '700' 
          }}>
            Features
          </div>
          <h2 style={{ 
            fontSize: '3rem', 
            fontWeight: '800', 
            color: 'white', 
            marginBottom: '1.5rem',
            lineHeight: '1.1'
          }}>
            AI & biometric security for modern workforce
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            From AI attendance tracking to biometric authentication, Timzi provides military-grade security for your workforce management.
          </p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '2.5rem' 
        }}>
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
