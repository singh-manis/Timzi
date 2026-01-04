import React from 'react';
import { motion } from 'framer-motion';

const FloatingCard = ({ icon, label, delay, x, y, color }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
                opacity: [0.4, 0.8, 0.4],
                y: [0, -15, 0],
                x: [0, 5, 0]
            }}
            transition={{
                duration: 4,
                delay: delay,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            style={{
                position: 'absolute',
                top: y,
                left: x,
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(10px)',
                border: `1px solid ${color || 'rgba(255, 255, 255, 0.1)'}`,
                padding: '0.75rem 1rem',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                boxShadow: `0 8px 32px 0 ${color ? color + '20' : 'rgba(0, 0, 0, 0.2)'}`,
                zIndex: 0,
                pointerEvents: 'none'
            }}
        >
            <div style={{ color: color || 'white' }}>{icon}</div>
            <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: '500' }}>{label}</span>
        </motion.div>
    );
};

export default FloatingCard;
