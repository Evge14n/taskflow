'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import Cookies from 'js-cookie';
import { User } from '@/types';

interface AuthState {
    user: User | null;
    token: string | null;
    _hasHydrated: boolean;
    setAuth: (user: User, token: string) => void;
    clearAuth: () => void;
    setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            _hasHydrated: false,

            setAuth: (user, token) => {
                Cookies.set('token', token, { expires: 7, sameSite: 'lax' });
                set({ user, token });
            },

            clearAuth: () => {
                Cookies.remove('token');
                set({ user: null, token: null });
            },

            setHasHydrated: (state) => {
                set({ _hasHydrated: state });
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ user: state.user, token: state.token }),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
                // Sync token with cookie on rehydrate
                if (state?.token) {
                    Cookies.set('token', state.token, { expires: 7, sameSite: 'lax' });
                }
            },
        }
    )
);

// Selector for hydration status
export const useHasHydrated = () => useAuthStore((state) => state._hasHydrated);
