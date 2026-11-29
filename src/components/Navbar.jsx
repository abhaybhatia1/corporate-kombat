import React, { useState } from 'react';
import { Heart, Sparkles, Music, Sliders, Menu, X, Smile } from 'lucide-react';

export default function Navbar({ onSendKiss, kissCount, isPlaying, onToggleMusic, onOpenPersonalize }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Our Story", href: "#story" },
    { label: "Memories", href: "#memories" },
    { label: "Why I Love You", href: "#reasons" },
    { label: "Love Letter", href: "#letter" },
    { label: "Fun & Games", href: "#interactive" },
    { label: "Forever", href: "#forever" }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: '16px',
        left: 0,
        right: 0,
        zIndex: 800,
        padding: '0 1.25rem',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none'
      }}
    >
      <div
        className="glass-pill"
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          padding: '0.65rem 1.4rem',
          maxWidth: '1060px',
          width: '100%',
          borderRadius: '9999px',
          border: '1px solid rgba(251, 207, 232, 0.7)',
          boxShadow: '0 10px 30px -10px rgba(225, 29, 72, 0.2)'
        }}
      >
        {/* Brand / Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
            color: '#be185d',
            fontWeight: 800,
            fontSize: '1.1rem',
            fontFamily: "'Dancing Script', cursive"
          }}
        >
          <span
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 4px 10px rgba(244, 63, 94, 0.35)'
            }}
          >
            <Heart size={16} fill="white" />
          </span>
          <span style={{ fontSize: '1.35rem', letterSpacing: '0.5px' }}>Always & Forever</span>
        </a>

        {/* Desktop Navigation Links */}
        <div
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '1.25rem'
          }}
          className="desktop-nav-links"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              style={{
                textDecoration: 'none',
                color: '#6b214f',
                fontSize: '0.9rem',
                fontWeight: 600,
                transition: 'color 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.target.style.color = '#db2777'}
              onMouseLeave={(e) => e.target.style.color = '#6b214f'}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Quick Kiss Sender */}
          <button
            onClick={onSendKiss}
            className="btn-romantic"
            style={{
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              boxShadow: '0 4px 14px rgba(244, 63, 94, 0.25)'
            }}
            title="Send a flying kiss to her!"
          >
            <span>💋 Send Kiss</span>
            {kissCount > 0 && (
              <span
                style={{
                  background: 'rgba(255,255,255,0.3)',
                  padding: '2px 7px',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}
              >
                {kissCount}
              </span>
            )}
          </button>

          {/* Personalize Button */}
          <button
            onClick={onOpenPersonalize}
            style={{
              background: '#fdf2f8',
              border: '1px solid #fbcfe8',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#db2777',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            title="Personalize Names, Date & Photos"
            aria-label="Personalize Settings"
          >
            <Sliders size={16} />
          </button>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-toggle"
            style={{
              background: 'none',
              border: 'none',
              color: '#9d174d',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center'
            }}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          className="glass-panel"
          style={{
            pointerEvents: 'auto',
            position: 'absolute',
            top: '70px',
            left: '1.25rem',
            right: '1.25rem',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              style={{
                textDecoration: 'none',
                color: '#831843',
                fontSize: '1rem',
                fontWeight: 600,
                padding: '8px 12px',
                borderRadius: '8px',
                background: 'rgba(253, 242, 248, 0.6)'
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {/* Media query helper styling */}
      <style>{`
        @media (min-width: 860px) {
          .desktop-nav-links {
            display: flex !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
