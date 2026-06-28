import { useState, useEffect, useCallback } from 'react';

export type AuthUser = {
    id: string;
    username: string;
    reputation: number;
    avatarUrl?: string;
};

export type AuthState =
    | { status: 'loading' }
    | { status: 'authenticated'; user: AuthUser }
    | { status: 'unauthenticated' }
    | { status: 'error' };

const VERIFY_URL = 'https://account.vanvatcorp.com/api/verify-token';
const PROFILE_URL = 'https://account.vanvatcorp.com/api/profile';

async function fetchAuthState(): Promise<AuthState> {
    const verifyRes = await fetch(VERIFY_URL, { credentials: 'include' });

    if (!verifyRes.ok) return { status: 'unauthenticated' };

    const profileRes = await fetch(PROFILE_URL, { credentials: 'include' });

    if (!profileRes.ok) return { status: 'unauthenticated' };

    const data = await profileRes.json();

    if (data.success && data.user) {
        return {
            status: 'authenticated',
            user: {
                id: data.user.id,
                username: data.user.username,
                reputation: data.user.reputation ?? 0,
                avatarUrl: data.user.avatarUrl,
            },
        };
    }

    return { status: 'unauthenticated' };
}

/**
 * Single auth check shared by both desktop and mobile slots.
 * No duplicate fetches — one hook instance, results passed as props.
 */
export function useAuth() {
    const [auth, setAuth] = useState<AuthState>({ status: 'loading' });

    const check = useCallback(async () => {
        setAuth({ status: 'loading' });
        try {
            const result = await fetchAuthState();
            setAuth(result);
        } catch {
            setAuth({ status: 'error' });
        }
    }, []);

    useEffect(() => { check(); }, [check]);

    return { auth, retry: check };
}
