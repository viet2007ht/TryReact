import React from 'react';
import { Star, RefreshCw } from 'lucide-react';
import { AuthState } from './useAuth';
import styles from './NavbarAuth.module.css';

const ACCOUNT_BASE = 'https://account.vanvatcorp.com';
const DEFAULT_AVATAR = 'https://www.vanvatcorp.com/public-res/default-avatar.png';

type Props = {
    auth: AuthState;
    retry: () => void;
    variant: 'desktop' | 'mobile';
};

export const NavbarAuth: React.FC<Props> = ({ auth, retry, variant }) => {
    const isMobile = variant === 'mobile';

    /* ── Loading skeleton ── */
    if (auth.status === 'loading') {
        return (
            <div className={isMobile ? styles.mobileLoading : styles.desktopLoading}>
                <div className={styles.skeletonAvatar} />
                <div className={styles.skeletonText} />
            </div>
        );
    }

    /* ── Error ── */
    if (auth.status === 'error') {
        return (
            <div className={isMobile ? styles.mobileError : styles.desktopError}>
                <span className={styles.errorText}>⚠ Lỗi kết nối</span>
                <button
                    className={styles.retryBtn}
                    onClick={retry}
                    aria-label="Thử lại"
                    title="Thử lại"
                >
                    <RefreshCw size={13} />
                    <span>Thử lại</span>
                </button>
            </div>
        );
    }

    /* ── Unauthenticated ── */
    if (auth.status === 'unauthenticated') {
        if (isMobile) {
            return (
                <div className={styles.mobileAuthButtons}>
                    <a className={styles.mobileLoginBtn} href={`${ACCOUNT_BASE}/login/`}>
                        Đăng nhập
                    </a>
                    <a className={styles.mobileRegisterBtn} href={`${ACCOUNT_BASE}/register/`}>
                        Đăng ký
                    </a>
                </div>
            );
        }
        return (
            <div className={styles.desktopAuthButtons}>
                <a className={styles.loginBtn} href={`${ACCOUNT_BASE}/login/`}>
                    Đăng nhập
                </a>
                <a className={styles.registerBtn} href={`${ACCOUNT_BASE}/register/`}>
                    Đăng ký
                </a>
            </div>
        );
    }

    /* ── Authenticated ── */
    const { user } = auth;
    const avatarSrc = `${ACCOUNT_BASE}/api/avatar/${user.id}`;

    if (isMobile) {
        return (
            <a
                className={styles.mobileProfile}
                href={`${ACCOUNT_BASE}/account-center/`}
            >
                <img
                    className={styles.avatar}
                    src={avatarSrc}
                    alt={user.username}
                    width={40}
                    height={40}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = DEFAULT_AVATAR; }}
                />
                <div className={styles.profileInfo}>
                    <span className={styles.username}>@{user.username}</span>
                    <span className={styles.reputation}>
                        <Star size={11} className={styles.starIcon} />
                        {user.reputation}
                    </span>
                </div>
            </a>
        );
    }

    return (
        <a
            className={styles.desktopProfile}
            href={`${ACCOUNT_BASE}/account-center/`}
        >
            <img
                className={styles.avatar}
                src={avatarSrc}
                alt={user.username}
                width={40}
                height={40}
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = DEFAULT_AVATAR; }}
            />
            <div className={styles.profileInfo}>
                <span className={styles.username}>@{user.username}</span>
                <span className={styles.reputation}>
                    <Star size={11} className={styles.starIcon} />
                    {user.reputation}
                </span>
            </div>
        </a>
    );
};
