import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { RootState } from '../../app/store';

const PAGE_SIZE = 10;

// Create axios instance with timeout
const axiosInstance = axios.create({
  timeout: 10000, // 10 seconds
});

type ApiUser = {
  login: { uuid: string };
  name: { title: string; first: string; last: string };
  email: string;
  phone: string;
  picture: { thumbnail: string; medium: string; large: string };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
  };
};

export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  city: string;
  country: string;
  street: string;
  state: string;
  postcode: string;
};

type UsersState = {
  items: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  currentPage: number;
};

const initialState: UsersState = {
  items: [],
  loading: false,
  error: null,
  searchTerm: '',
  currentPage: 1,
};

export const fetchUsers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>('users/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get<{ results: ApiUser[] }>(
      'https://randomuser.me/api/?results=50',
    );

    const users: User[] = response.data.results.map((u) => ({
      id: u.login.uuid,
      fullName: `${u.name.first} ${u.name.last}`,
      email: u.email,
      phone: u.phone,
      avatar: u.picture.medium,
      city: u.location.city,
      country: u.location.country,
      street: `${u.location.street.number} ${u.location.street.name}`,
      state: u.location.state,
      postcode: String(u.location.postcode),
    }));

    return users;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      let errorMessage = 'Failed to load users. Please try again.';
      
      if (error.code === 'ECONNABORTED') {
        errorMessage = 'Request timeout. Please check your connection and try again.';
      } else if (error.response?.status === 429) {
        errorMessage = 'Too many requests. Please try again later.';
      } else if (error.response?.status) {
        errorMessage =
          error.response?.data?.message ??
          `Server error (${error.response.status}). Please try again.`;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return rejectWithValue(errorMessage);
    }
    return rejectWithValue('Failed to load users. Please try again.');
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchTerm(state, action: { payload: string }) {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action: { payload: number }) {
      state.currentPage = action.payload;
    },
    resetUsersState() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
        state.currentPage = 1;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ??
          action.error.message ??
          'Failed to load users. Please try again.';
        state.items = [];
      });
  },
});

export const { setSearchTerm, setCurrentPage, resetUsersState } =
  usersSlice.actions;

export default usersSlice.reducer;

// Selectors
const selectUsersState = (state: RootState) => state.users;

export const selectAllUsers = createSelector(
  [selectUsersState],
  (usersState) => usersState.items,
);

export const selectSearchTerm = createSelector(
  [selectUsersState],
  (usersState) => usersState.searchTerm,
);

export const selectCurrentPage = createSelector(
  [selectUsersState],
  (usersState) => usersState.currentPage,
);

export const selectFilteredUsers = createSelector(
  [selectAllUsers, selectSearchTerm],
  (users, searchTerm) => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return users;

    return users.filter((user) => {
      return (
        user.fullName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.city.toLowerCase().includes(term) ||
        user.country.toLowerCase().includes(term)
      );
    });
  },
);

export const selectPaginatedUsers = createSelector(
  [selectFilteredUsers, selectCurrentPage],
  (filteredUsers, currentPage) => {
    const start = (currentPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return filteredUsers.slice(start, end);
  },
);

export const selectUsersMeta = createSelector(
  [selectUsersState, selectFilteredUsers],
  (state, filtered) => ({
    loading: state.loading,
    error: state.error,
    total: state.items.length,
    filteredTotal: filtered.length,
    currentPage: state.currentPage,
    pageSize: PAGE_SIZE,
    searchTerm: state.searchTerm,
  }),
);

