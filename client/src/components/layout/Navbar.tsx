import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import { useAuth } from './useAuth';
import { NavbarAuth } from './NavbarAuth';

const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Single auth check — result passed to both desktop + mobile slots
    const { auth, retry } = useAuth();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Clean up any pending timer on unmount
    useEffect(() => {
        return () => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        };
    }, []);

    const openMenu = () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        setIsClosing(false);
        setIsMenuOpen(true);
    };

    const closeMenu = () => {
        setIsClosing(true);
        // Wait for the slide-up animation to finish before removing from DOM
        closeTimerRef.current = setTimeout(() => {
            setIsMenuOpen(false);
            setIsClosing(false);
        }, 220);
    };

    const toggleMenu = () => (isMenuOpen ? closeMenu() : openMenu());

    const navLinks = [
        { name: 'Dịch vụ', href: 'https://services.vanvatcorp.com/' },
        { name: 'Về chúng tôi', href: '#about' },
        { name: 'Nhóm', href: '#team' },
        { name: 'Sự nghiệp', href: '#careers' },
        { name: 'Liên hệ', href: '#contact' },
    ];

    const navClass = [styles.nav, isScrolled ? styles.scrolled : ''].join(' ');

    return (
        <nav id="main-nav" className={navClass}>
            {/* ── Pill shell ── */}
            <div className={styles.inner}>

                {/* Logo */}
                <a className={styles.logoLink} href="https://www.vanvatcorp.com/">
                    <img
                        className={styles.logoImg}
                        alt="Logo Tập đoàn Vạn Vật"
                        src="https://www.vanvatcorp.com/public-res/logo-512.jpg"
                        width="32"
                        height="32"
                    />
                    <span className={styles.logoText}>Tập đoàn Vạn Vật</span>
                </a>

                {/* Desktop nav links */}
                <div className={styles.links}>
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className={styles.link}>
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Auth slot — desktop */}
                <div className={styles.authSlot}>
                    <NavbarAuth auth={auth} retry={retry} variant="desktop" />
                </div>

                {/* Mobile hamburger */}
                <button
                    className={styles.mobileToggle}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* ── Mobile dropdown (slide down / up) ── */}
            {isMenuOpen && (
                <div
                    className={[
                        styles.mobileMenu,
                        isClosing ? styles.mobileMenuClosing : '',
                    ].join(' ')}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={styles.mobileLink}
                            onClick={closeMenu}
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* Auth slot — mobile */}
                    <div className={styles.mobileAuthSlot}>
                        <NavbarAuth auth={auth} retry={retry} variant="mobile" />
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
