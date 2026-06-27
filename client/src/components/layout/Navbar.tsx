import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Dịch vụ', href: 'https://services.vanvatcorp.com/' },
        { name: 'Về chúng tôi', href: '#about' },
        { name: 'Nhóm', href: '#team' },
        { name: 'Sự nghiệp', href: '#careers' },
        { name: 'Liên hệ', href: '#contact' },
    ];

    return (
        <>
            <style>{`
                #vvc-nav {
                    position: fixed;
                    top: 16px;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 50;
                    width: calc(100% - 40px);
                    max-width: 900px;
                    transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
                }

                #vvc-nav-inner {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 56px;
                    padding: 0 20px;
                    border-radius: 9999px;
                    border: 1px solid rgba(255, 255, 255, 0.22);
                    backdrop-filter: blur(20px) saturate(160%);
                    -webkit-backdrop-filter: blur(20px) saturate(160%);
                    background: rgba(255, 255, 255, 0.10);
                    box-shadow:
                        0 4px 24px rgba(0, 0, 0, 0.10),
                        0 1px 0px rgba(255, 255, 255, 0.20) inset;
                    transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
                }

                #vvc-nav.scrolled #vvc-nav-inner {
                    background: rgba(255, 255, 255, 0.80);
                    border-color: rgba(0, 0, 0, 0.07);
                    box-shadow:
                        0 8px 32px rgba(0, 0, 0, 0.12),
                        0 1px 0px rgba(255, 255, 255, 0.90) inset;
                }

                .vvc-logo-text {
                    font-size: 16px;
                    font-weight: 700;
                    color: #fff;
                    transition: color 0.3s;
                    white-space: nowrap;
                    text-decoration: none;
                }

                #vvc-nav.scrolled .vvc-logo-text {
                    color: #1d4ed8;
                }

                .vvc-logo-img {
                    height: 32px;
                    width: 32px;
                    border-radius: 50%;
                    flex-shrink: 0;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
                }

                .vvc-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }

                .vvc-nav-link {
                    font-size: 13.5px;
                    font-weight: 500;
                    color: rgba(255, 255, 255, 0.88);
                    padding: 6px 12px;
                    border-radius: 9999px;
                    text-decoration: none;
                    transition: all 0.2s;
                    white-space: nowrap;
                }

                .vvc-nav-link:hover {
                    background: rgba(255, 255, 255, 0.15);
                    color: #fff;
                }

                #vvc-nav.scrolled .vvc-nav-link {
                    color: #374151;
                }

                #vvc-nav.scrolled .vvc-nav-link:hover {
                    background: rgba(37, 99, 235, 0.08);
                    color: #1d4ed8;
                }

                .vvc-auth-slot {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-shrink: 0;
                }

                .vvc-mobile-toggle {
                    display: none;
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: rgba(255, 255, 255, 0.88);
                    padding: 6px;
                    border-radius: 50%;
                    transition: all 0.2s;
                    line-height: 1;
                }

                .vvc-mobile-toggle:hover {
                    background: rgba(255, 255, 255, 0.15);
                    color: #fff;
                }

                #vvc-nav.scrolled .vvc-mobile-toggle {
                    color: #374151;
                }

                #vvc-nav.scrolled .vvc-mobile-toggle:hover {
                    background: rgba(37, 99, 235, 0.08);
                    color: #1d4ed8;
                }

                .vvc-mobile-menu {
                    margin-top: 10px;
                    border-radius: 24px;
                    border: 1px solid rgba(255, 255, 255, 0.22);
                    backdrop-filter: blur(20px) saturate(160%);
                    -webkit-backdrop-filter: blur(20px) saturate(160%);
                    background: rgba(255, 255, 255, 0.12);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.14);
                    overflow: hidden;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                #vvc-nav.scrolled .vvc-mobile-menu {
                    background: rgba(255, 255, 255, 0.88);
                    border-color: rgba(0, 0, 0, 0.07);
                }

                .vvc-mobile-link {
                    display: block;
                    padding: 12px 20px;
                    font-size: 14px;
                    font-weight: 500;
                    color: rgba(255, 255, 255, 0.90);
                    text-decoration: none;
                    transition: all 0.15s;
                }

                .vvc-mobile-link:hover {
                    background: rgba(255, 255, 255, 0.12);
                    color: #fff;
                }

                #vvc-nav.scrolled .vvc-mobile-link {
                    color: #374151;
                }

                #vvc-nav.scrolled .vvc-mobile-link:hover {
                    background: rgba(37, 99, 235, 0.07);
                    color: #1d4ed8;
                }

                .vvc-mobile-auth {
                    border-top: 1px solid rgba(255, 255, 255, 0.12);
                    padding: 12px 16px;
                }

                #vvc-nav.scrolled .vvc-mobile-auth {
                    border-color: rgba(0, 0, 0, 0.07);
                }

                @media (max-width: 768px) {
                    #vvc-nav {
                        top: 12px;
                        width: calc(100% - 24px);
                    }

                    .vvc-nav-links {
                        display: none;
                    }

                    .vvc-auth-slot.desktop-only {
                        display: none;
                    }

                    .vvc-mobile-toggle {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                }
            `}</style>

            <nav id="vvc-nav" className={isScrolled ? 'scrolled' : ''}>
                <div id="vvc-nav-inner">
                    {/* Logo */}
                    <a href="https://www.vanvatcorp.com/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
                        <img
                            className="vvc-logo-img"
                            alt="Logo Tập đoàn Vạn Vật"
                            src="https://www.vanvatcorp.com/public-res/logo-512.jpg"
                            width="32"
                            height="32"
                        />
                        <span className="vvc-logo-text">Tập đoàn Vạn Vật</span>
                    </a>

                    {/* Desktop nav links */}
                    <div className="vvc-nav-links">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="vvc-nav-link">
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Auth slot — desktop (Supabase injects here) */}
                    <div className="vvc-auth-slot desktop-only" id="auth-navbar-placeholder" />

                    {/* Mobile toggle */}
                    <button
                        className="vvc-mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* Mobile dropdown */}
                {isMenuOpen && (
                    <div className="vvc-mobile-menu">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="vvc-mobile-link"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        {/* Auth slot — mobile (Supabase injects here) */}
                        <div className="vvc-mobile-auth" id="auth-navbar-mobile-placeholder" />
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;