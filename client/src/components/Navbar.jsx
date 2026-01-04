import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      transition: 'all 0.3s ease',
      borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
      background: scrolled ? 'rgba(5, 10, 20, 0.7)' : 'transparent',
      backdropFilter: 'blur(12px)',
      padding: scrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

        {/* Brand */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.3)'
          }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.25rem' }}>T</span>
          </div>
          <span style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: 'white',
            letterSpacing: '-0.02em',
            fontFamily: 'var(--font-sans)'
          }}>
            Timzi<span style={{ color: '#3b82f6' }}>.</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }} className="hidden-mobile">
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['Features', 'How it Works', 'Pricing', 'Resources'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} style={{
                color: 'var(--color-text-secondary)',
                fontSize: '0.95rem',
                fontWeight: '500',
                transition: 'color 0.2s',
                position: 'relative',
                padding: '0.5rem 0'
              }}
                onMouseEnter={(e) => e.target.style.color = 'white'}
                onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
              >
                {item}
              </a>
            ))}
          </div>

          <div style={{ height: '24px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{
              background: 'transparent',
              color: 'white',
              border: 'none',
              fontWeight: '500',
              fontSize: '0.95rem',
              padding: '0.5rem 1rem',
              cursor: 'pointer'
            }}>
              Log In
            </button>
            <button style={{
              background: 'white',
              color: 'black',
              border: 'none',
              padding: '0.6rem 1.25rem',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.1)'
            }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 0 25px rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.1)';
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
