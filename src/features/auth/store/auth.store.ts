import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../../../shared/types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  accessToken: string | null;
  refreshToken: string | null;
  tokenType: string | null;
  expiresAt: number | null;

  getIsAuthenticated: () => boolean;
  setAuthenticated: (isAuthenticated: boolean) => void;
  updateUser: (userData: User | null) => void;
  setLoading: (loading: boolean) => void;

  logout: () => void;

  // Tokens
  setTokensFromData: (data: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
  }) => void;

  getAccessToken: () => string | null;
  getRefreshToken: () => string | null;
  isTokenExpired: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      isLoading: false,
      accessToken: null,
      refreshToken: null,
      tokenType: 'Bearer',
      expiresAt: null,

      getIsAuthenticated: () => get().isAuthenticated,
      setAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
      updateUser: (userData: User | null) => set({ user: userData }),
      setLoading: (loading: boolean) => set({ isLoading: loading }),

      setTokensFromData: ({ access_token, refresh_token, token_type, expires_in }) => {
        const expiresAt = Date.now() + expires_in * 1000;
        set({
          accessToken: access_token,
          refreshToken: refresh_token,
          tokenType: token_type ?? 'Bearer',
          expiresAt,
          isAuthenticated: true,
        });
      },

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          accessToken: null,
          refreshToken: null,
          tokenType: null,
          expiresAt: null,
        }),

      getAccessToken: () => {
        const { accessToken, expiresAt } = get();
        if (expiresAt && Date.now() > expiresAt) {
          get().logout();
          return null;
        }
        return accessToken;
      },

      getRefreshToken: () => get().refreshToken,

      isTokenExpired: () => {
        const { expiresAt } = get();
        return !expiresAt || Date.now() > expiresAt - 30000; // margem 30s
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        tokenType: state.tokenType,
        expiresAt: state.expiresAt,
      }),
    }
  )
);