import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

export type Profile = {
  name: string;
  phone: string;
  jobTitle: string;
  yearsOfExperience: number | null;
  address: string;
  workingHours: string;
};

type ProfileState = {
  data: Profile;
  loading: boolean;
  error: string | null;
  lastSavedAt: string | null;
};

const initialState: ProfileState = {
  data: {
    name: 'Demo User',
    phone: '',
    jobTitle: '',
    yearsOfExperience: null,
    address: '',
    workingHours: '',
  },
  loading: false,
  error: null,
  lastSavedAt: null,
};

type SavePayload = Profile;

export const saveProfile = createAsyncThunk<
  Profile,
  SavePayload,
  { rejectValue: string }
>('profile/saveProfile', async (payload, { rejectWithValue }) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // Simulate random failure (commented out by default)
    // if (Math.random() < 0.1) throw new Error('Network error');
    return payload;
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue('Failed to save profile.');
  }
});

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfileField(
      state,
      action: PayloadAction<{ field: keyof Profile; value: Profile[keyof Profile] }>,
    ) {
      state.data[action.payload.field] = action.payload.value as never;
    },
    resetProfile() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.data = action.payload;
        state.lastSavedAt = new Date().toISOString();
      })
      .addCase(saveProfile.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ??
          action.error.message ??
          'Failed to save profile. Please try again.';
      });
  },
});

export const { setProfileField, resetProfile } = profileSlice.actions;

export const selectProfile = (state: RootState) => state.profile.data;
export const selectProfileMeta = (state: RootState) => ({
  loading: state.profile.loading,
  error: state.profile.error,
  lastSavedAt: state.profile.lastSavedAt,
});

export default profileSlice.reducer;
