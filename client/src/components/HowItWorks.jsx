import React from 'react';
import { motion } from 'framer-motion';
import { Building2, UserPlus, Settings, BarChart2 } from 'lucide-react';

const Step = ({ step, index, isLast }) => {
    const isEven = index % 2 === 0;

    return (
        <div style={{ position: 'relative', display: 'flex', gap: '2rem', marginBottom: isLast ? 0 : '4rem' }}>
            {/* Timeline Line */}
            {!isLast && (
                <div style={{
                    position: 'absolute',
                    left: '24px',
                    top: '50px',
                    bottom: '-64px',
                    width: '2px',
                    background: 'linear-gradient(to bottom, #3b82f6, rgba(59, 130, 246, 0.1))',
                    zIndex: 0
                }} />
            )}

            {/* Icon Node */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                style={{
                    width: '50px',
                    height: '50px',
                    background: '#0f172a',
                    border: '1px solid rgba(59, 130, 246, 0.5)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1,
                    flexShrink: 0,
                    boxShadow: '0 0 15px rgba(59, 130, 246, 0.2)'
                }}
            >
                <div style={{ color: '#60a5fa' }}>{step.icon}</div>
            </motion.div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.1 }}
                style={{ paddingTop: '0.5rem' }}
            >
                <div style={{
                    fontSize: '0.875rem',
                    fontWeight: '700',
                    color: '#60a5fa',
                    marginBottom: '0.5rem',
                    letterSpacing: '0.05em'
                }}>
                    STEP {step.num}
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', marginBottom: '0.75rem' }}>
                    {step.title}
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', fontSize: '1.05rem', maxWidth: '500px' }}>
                    {step.desc}
                </p>
            </motion.div>
        </div>
    );
};

const HowItWorks = () => {
    const steps = [
        {
            num: "01",
            title: "Setup Your Organization",
            desc: "Create your company profile, define departments, and configure your organizational structure in minutes.",
            icon: <Building2 size={24} />
        },
        {
            num: "02",
            title: "Onboard Employees",
            desc: "Add employees, assign roles, and set up automated onboarding workflows with document collection.",
            icon: <UserPlus size={24} />
        },
        {
            num: "03",
            title: "Configure Policies",
            desc: "Set attendance rules, leave policies, and approval workflows tailored to your organization.",
            icon: <Settings size={24} />
        },
        {
            num: "04",
            title: "Track & Analyze",
            desc: "Monitor attendance, generate reports, and gain actionable insights into your workforce.",
            icon: <BarChart2 size={24} />
        }
    ];

    return (
        <section id="how-it-works" style={{ padding: '8rem 0', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                    {/* Left Side: Sticky Title */}
                    <div style={{ alignSelf: 'start', position: 'sticky', top: '100px', textAlign: 'left' }}>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="section-title" style={{ marginBottom: '1.5rem', fontSize: '3rem', lineHeight: '1.1', textAlign: 'left' }}>
                                Streamlined <br />
                                <span style={{ color: '#60a5fa' }}>Process</span>
                            </h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '400px' }}>
                                Get started in minutes. Our intuitive setup process gets you up and running quickly.
                            </p>

                            <button style={{
                                marginTop: '2rem',
                                padding: '1rem 2rem',
                                background: 'white',
                                color: 'black',
                                border: 'none',
                                borderRadius: '0.5rem',
                                fontWeight: '600',
                                fontSize: '1rem',
                                cursor: 'pointer'
                            }}>
                                Start Setup Now →
                            </button>
                        </motion.div>
                    </div>

                    {/* Right Side: Timeline Steps */}
                    <div>
                        {steps.map((step, index) => (
                            <Step key={index} step={step} index={index} isLast={index === steps.length - 1} />
                        ))}
                    </div>

                </div>
            </div>
        </section >
    );
};

export default HowItWorks;
