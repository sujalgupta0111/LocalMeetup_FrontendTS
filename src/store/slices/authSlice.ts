
import type { User } from "@/types/vartalap/vartalapinterfaces";
import { createSlice ,type PayloadAction} from "@reduxjs/toolkit";

export interface AuthUser {
  id?: string;
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  avatarUrl?: string;
  isOnline?: boolean;
  lastSeen?: string;
  [key: string]: unknown;
}

interface AuthState {

  isAuthenticated: boolean;
  user: AuthUser | null;
  token: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
  theme: 'light' | 'dark';

}

interface LoginPayload {
  user: AuthUser;
  token: string;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
  accessToken: null,
  refreshToken: null,
  theme: 'light',
};

const authSlice = createSlice({
  
  name: "auth",
  
  initialState,
  
  reducers: {

    setLoading: (state, action: { payload: boolean }) => {
      state.loading = action.payload;
    },

    setError: (state, action: { payload: string | null }) => {
      state.error = action.payload;
    },

    loginSuccess: (state, action: { payload: LoginPayload }) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.accessToken = action.payload.token;
      state.refreshToken = action.payload.token;
      state.loading = false;
      state.error = null;
    },

    loginFailure : (state, action: { payload: string }) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.loading = false;
      state.error = action.payload;
    },

    registerSuccess : (state, action: { payload: LoginPayload }) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.accessToken = action.payload.token;
      state.refreshToken = action.payload.token;
      state.loading = false;
      state.error = null;
    },

    registerFailure : (state, action: { payload: string }) => {
      state.loading = false;
      state.error = action.payload;
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.loading = false;
      state.error = null;
    },

    setUser: (state, action: { payload: AuthUser | null }) => {
      state.user = action.payload;
    },

    toggleTheme: (state) => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      state.theme = nextTheme;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', nextTheme === 'dark');
      }
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload } as AuthUser;
      }
    },
  },
});

export const {
  setLoading,
  setError,
  loginSuccess,
  loginFailure,
  registerSuccess,
  registerFailure,
  logout,
  setUser,
  toggleTheme,
  updateUser,
} = authSlice.actions;

export default authSlice.reducer;
