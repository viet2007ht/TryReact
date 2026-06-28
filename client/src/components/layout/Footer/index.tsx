import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './Footer.module.css';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
}

const Github: React.FC<IconProps> = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const Facebook: React.FC<IconProps> = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const Linkedin: React.FC<IconProps> = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const Twitter: React.FC<IconProps> = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

/* ─── Data ───────────────────────────────────────────────────────────────── */

const COLUMNS = [
    {
        heading: 'Sản phẩm',
        links: [
            { label: 'OpenEditz', href: 'https://app.vanvatcorp.com/double-clips', external: true },
            { label: 'OpenBooks', href: 'https://books.vanvatcorp.com/', external: true },
            { label: 'Soprise', href: 'https://soprise.vanvatcorp.com/', external: true },
            { label: 'Dịch vụ', href: 'https://services.vanvatcorp.com/', external: true },
        ],
    },
    {
        heading: 'Công ty',
        links: [
            { label: 'Về chúng tôi', href: '#about', external: false },
            { label: 'Nhóm', href: '#team', external: false },
            { label: 'Sự nghiệp', href: '#careers', external: false },
            { label: 'Liên hệ', href: '#contact', external: false },
        ],
    },
    {
        heading: 'Pháp lý',
        links: [
            { label: 'Privacy Policy', href: 'https://www.vanvatcorp.com/privacy-policy', external: false },
            { label: 'Terms of Service', href: 'https://www.vanvatcorp.com/terms-of-service', external: false },
            { label: 'Sitemap', href: 'https://www.vanvatcorp.com/van-vat-corporation/sitemap/', external: false },
        ],
    },
] as const;

const SOCIALS = [
    { label: 'GitHub', href: 'https://github.com/VanVatCorporation', Icon: Github },
    { label: 'Facebook', href: 'https://www.facebook.com/vanvatcorp', Icon: Facebook },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/vanvatcorp', Icon: Linkedin },
    { label: 'Twitter/X', href: 'https://twitter.com/vanvatcorp', Icon: Twitter },
] as const;

/* ─── Component ──────────────────────────────────────────────────────────── */

const Footer: React.FC = () => {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer} id="main-footer">
            <div className={styles.container}>

                {/* ── Main grid ── */}
                <div className={styles.grid}>

                    {/* Brand column */}
                    <div className={styles.brand}>
                        <a href="https://www.vanvatcorp.com/" className={styles.brandLink}>
                            <img
                                src="https://www.vanvatcorp.com/public-res/logo-512.jpg"
                                alt="Logo Tập đoàn Vạn Vật"
                                width={36}
                                height={36}
                                className={styles.brandLogo}
                            />
                            <span className={styles.brandName}>Tập đoàn Vạn Vật</span>
                        </a>
                        <p className={styles.tagline}>
                            Xây dựng công nghệ vì con người —<br />
                            từ Việt Nam ra thế giới.
                        </p>
                        <div className={styles.socials}>
                            {SOCIALS.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className={styles.socialIcon}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Icon size={17} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {COLUMNS.map((col) => (
                        <div key={col.heading} className={styles.column}>
                            <h3 className={styles.columnHeading}>{col.heading}</h3>
                            <ul className={styles.linkList}>
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className={styles.link}
                                            {...(link.external
                                                ? { target: '_blank', rel: 'noopener noreferrer' }
                                                : {})}
                                        >
                                            {link.label}
                                            {link.external && (
                                                <ArrowUpRight size={12} className={styles.externalIcon} />
                                            )}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* ── Bottom bar ── */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        © {year} Tập đoàn Vạn Vật. All rights reserved.
                    </p>
                    <p className={styles.madeWith}>
                        Made with ♥ in Việt Nam
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;