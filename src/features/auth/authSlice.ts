import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

type Tokens = {
  access: string | null;
  refresh: string | null;
};

type AuthState = {
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  tokens: Tokens;
};

const STORAGE_KEY = 'authTokens';

const getInitialState = (): AuthState => {
  if (typeof window === 'undefined') {
    return {
      isAuthenticated: false,
      loading: false,
      error: null,
      tokens: { access: null, refresh: null },
    };
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return {
        isAuthenticated: false,
        loading: false,
        error: null,
        tokens: { access: null, refresh: null },
      };
    }

    const parsed: Tokens = JSON.parse(stored);
    return {
      isAuthenticated: Boolean(parsed.access),
      loading: false,
      error: null,
      tokens: {
        access: parsed.access ?? null,
        refresh: parsed.refresh ?? null,
      },
    };
  } catch {
    return {
      isAuthenticated: false,
      loading: false,
      error: null,
      tokens: { access: null, refresh: null },
    };
  }
};

const initialState: AuthState = getInitialState();

type LoginPayload = {
  email: string;
  password: string;
  remember: boolean;
};

export const login = createAsyncThunk<
  { tokens: Tokens },
  LoginPayload,
  { rejectValue: string }
// eslint-disable-next-line @typescript-eslint/no-unused-vars
>('auth/login', async ({ email, password, remember }, { rejectWithValue }) => {
  // Simulate async API call
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const isValid =
    email === 'q@quantum.io' && password === 'qTask123#';

  if (!isValid) {
    return rejectWithValue('Invalid email or password.');
  }

  const tokens: Tokens = {
    access: 'fake-token',
    refresh: 'fake-refresh',
  };

  // Always save tokens to localStorage for persistence across refreshes
  // The remember flag is available for future use to determine session behavior
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
  }

  return { tokens };
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      state.tokens = { access: null, refresh: null };
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        login.fulfilled,
        (state, action: PayloadAction<{ tokens: Tokens }>,
        ) => {
          state.loading = false;
          state.error = null;
          state.tokens = action.payload.tokens;
          state.isAuthenticated = Boolean(action.payload.tokens.access);
        },
      )
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.tokens = { access: null, refresh: null };
        state.error =
          action.payload ??
          action.error.message ??
          'Unable to sign in. Please try again.';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
