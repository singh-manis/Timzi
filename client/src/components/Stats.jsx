import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

const Counter = ({ value, prefix = "", suffix = "" }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = `${prefix}${Math.floor(latest)}${suffix}`;
            }
        });
    }, [springValue, prefix, suffix]);

    return <span ref={ref} />;
};

const Stats = () => {
    const stats = [
        { value: 80, prefix: "", suffix: "%", label: "Time Saved on Admin", sub: "Less paperwork, more strategy" },
        { value: 50, prefix: "₹", suffix: "K", label: "Monthly Savings", sub: "Average for 100 employees" },
        { value: 2, prefix: "", suffix: "mo", label: "Payback Period", sub: "Quick return on investment" },
        { value: 20, prefix: "", suffix: "hrs", label: "Weekly Time Saved", sub: "Per HR team member" }
    ];

    return (
        <section style={{ padding: '4rem 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', background: 'rgba(17, 24, 39, 0.5)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                    {stats.map((stat, index) => (
                        <div key={index}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                style={{
                                    fontSize: '3.5rem',
                                    fontWeight: '800',
                                    color: 'var(--color-primary-light)',
                                    lineHeight: '1',
                                    marginBottom: '0.5rem'
                                }}
                            >
                                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                                viewport={{ once: true }}
                            >
                                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>
                                    {stat.label}
                                </div>
                                <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                                    {stat.sub}
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
