import React, { useState, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const PricingCard = ({ plan, isAnnual }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useMotionTemplate`calc(${mouseYSpring} * -0.5deg)`;
    const rotateY = useMotionTemplate`calc(${mouseXSpring} * 0.5deg)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct * 20);
        y.set(yPct * 20);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: plan.delay }}
            viewport={{ once: true }}
            className="pricing-card-wrapper"
        >
            <div style={{
                background: plan.highlight
                    ? 'linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95))'
                    : 'rgba(17, 24, 39, 0.6)',
                backdropFilter: 'blur(20px)',
                border: plan.highlight ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '1.5rem',
                padding: '2.5rem',
                position: 'relative',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: plan.highlight ? '0 0 40px rgba(59, 130, 246, 0.15)' : 'none',
                overflow: 'hidden'
            }}>

                {/* Shimmer Effect for Highlighted Card */}
                {plan.highlight && (
                    <div className="absolute inset-0 z-0 pointer-events-none">
                        <div style={{
                            position: 'absolute',
                            top: 0, left: 0, right: 0, height: '1px',
                            background: 'linear-gradient(90deg, transparent, #60a5fa, transparent)',
                            animation: 'shimmer 2s infinite linear'
                        }} />
                    </div>
                )}

                <div style={{ transform: "translateZ(20px)", marginBottom: '2rem' }}>
                    {plan.highlight && (
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'rgba(59, 130, 246, 0.2)',
                            color: '#60a5fa',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '99px',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            marginBottom: '1rem',
                            border: '1px solid rgba(59, 130, 246, 0.3)'
                        }}>
                            <Sparkles size={12} /> Most Popular
                        </div>
                    )}
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>{plan.name}</h3>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>{plan.desc}</p>
                </div>

                <div style={{ transform: "translateZ(30px)", marginBottom: '2.5rem' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isAnnual ? "annual" : "monthly"}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <span style={{ fontSize: '3.5rem', fontWeight: '800', color: 'white', letterSpacing: '-0.03em' }}>
                                {plan.price(isAnnual)}
                            </span>
                            {plan.period && (
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', marginLeft: '0.5rem' }}>
                                    {plan.period}
                                </span>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div style={{ transform: "translateZ(20px)", flex: 1 }}>
                    <ul style={{ listStyle: 'none', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {plan.features.map((feature, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#cbd5e1', fontSize: '1rem' }}>
                                <div style={{
                                    background: plan.highlight ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                                    borderRadius: '50%',
                                    padding: '2px',
                                    display: 'flex'
                                }}>
                                    <Check size={14} color={plan.highlight ? "white" : "#cbd5e1"} strokeWidth={3} />
                                </div>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                <div style={{ transform: "translateZ(20px)" }}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '0.75rem',
                            fontSize: '1rem',
                            fontWeight: '600',
                            border: plan.highlight ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                            background: plan.highlight ? 'linear-gradient(to right, #3b82f6, #2563eb)' : 'rgba(255,255,255,0.05)',
                            color: 'white',
                            cursor: 'pointer',
                            boxShadow: plan.highlight ? '0 10px 20px -5px rgba(59, 130, 246, 0.4)' : 'none'
                        }}>
                        {plan.button}
                    </motion.button>
                </div>

            </div>
        </motion.div>
    );
};

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(true);

    const plans = [
        {
            name: "Starter",
            desc: "Perfect for small teams",
            price: () => "Free",
            period: "",
            features: [
                "Up to 10 employees",
                "Basic attendance tracking",
                "Simple leave management",
                "Email support"
            ],
            button: "Start Free",
            highlight: false,
            delay: 0
        },
        {
            name: "Professional",
            desc: "For growing organizations",
            price: (annual) => annual ? "₹89" : "₹99",
            period: "/user/mo",
            features: [
                "Unlimited employees",
                "Advanced analytics",
                "Custom workflows",
                "Role-based access",
                "Priority support"
            ],
            button: "Get Started",
            highlight: true,
            delay: 0.2
        },
        {
            name: "Enterprise",
            desc: "For large organizations",
            price: () => "Custom",
            period: "",
            features: [
                "Everything in Pro",
                "Multi-tenancy",
                "Dedicated account manager",
                "SLA guarantee",
                "On-premise option"
            ],
            button: "Contact Sales",
            highlight: false,
            delay: 0.4
        }
    ];

    return (
        <section id="pricing" style={{ padding: '8rem 0', background: '#0a0f1c', perspective: '1000px' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Transparent pricing</h2>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                        {/* Label: Monthly */}
                        <span
                            onClick={() => setIsAnnual(false)}
                            style={{
                                color: !isAnnual ? 'white' : '#6b7280',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'color 0.3s'
                            }}>
                            Monthly
                        </span>

                        {/* Switch */}
                        <div
                            onClick={() => setIsAnnual(!isAnnual)}
                            style={{
                                width: '70px',
                                height: '36px',
                                background: '#1f2937',
                                borderRadius: '99px',
                                padding: '4px',
                                cursor: 'pointer',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                position: 'relative'
                            }}
                        >
                            <motion.div
                                animate={{ x: isAnnual ? 34 : 0 }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                style={{
                                    width: '28px',
                                    height: '28px',
                                    background: 'linear-gradient(to bottom, #60a5fa, #3b82f6)',
                                    borderRadius: '50%',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
                                }}
                            />
                        </div>

                        {/* Label: Annually */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span
                                onClick={() => setIsAnnual(true)}
                                style={{
                                    color: isAnnual ? 'white' : '#6b7280',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'color 0.3s'
                                }}>
                                Annually
                            </span>

                            {/* Discount Badge */}
                            <motion.span
                                animate={{ scale: [1, 1.05, 1], rotate: [0, -2, 2, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                style={{
                                    background: 'rgba(16, 185, 129, 0.1)',
                                    color: '#34d399',
                                    fontSize: '0.75rem',
                                    fontWeight: '700',
                                    padding: '0.25rem 0.6rem',
                                    borderRadius: '99px',
                                    border: '1px solid rgba(16, 185, 129, 0.2)',
                                    whiteSpace: 'nowrap'
                                }}>
                                SAVE 20%
                            </motion.span>
                        </div>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '3rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {plans.map((plan, index) => (
                        <PricingCard key={index} plan={plan} isAnnual={isAnnual} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
