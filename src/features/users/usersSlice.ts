import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsers, createUser, updateUser, deleteUser, User } from '../../api/api';

interface UsersState {
  list: User[];
  loading: boolean;
  page: number;
  totalPages: number;
  error?: string | null;
}

const API_KEY = 'reqres-free-v1'; // ✅ Required for all reqres.in API calls

// 🔹 Get Users
export const getUsers = createAsyncThunk('users/getUsers', async (page: number, { rejectWithValue }) => {
  try {
    const res = await fetchUsers(page, API_KEY);
    return res.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch users');
  }
});

// 🔹 Add User
export const addUser = createAsyncThunk('users/addUser', async (user: User, { rejectWithValue }) => {
  try {
    const res = await createUser(user, API_KEY);
    // ✅ Fallback ID for local state
    return { ...user, id: res.data.id || Date.now() };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to create user');
  }
});

// 🔹 Edit User
export const editUser = createAsyncThunk(
  'users/editUser',
  async ({ id, data }: { id: number; data: User }, { rejectWithValue }) => {
    try {
      const res = await updateUser(id, data, API_KEY);
      // Merge id and existing user data
      return { id, ...data, ...res.data }; 
      // now payload contains all fields needed by the slice
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update user');
    }
  }
);

// 🔹 Delete User
export const removeUser = createAsyncThunk(
  'users/removeUser',
  async (id: number, { rejectWithValue }) => {
    try {
      await deleteUser(id, API_KEY); // API call
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete user');
    }
  }
);

const initialState: UsersState = {
  list: [],
  loading: false,
  page: 1,
  totalPages: 1,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 🔹 Get users
      .addCase(getUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.page = action.payload.page;
        state.totalPages = action.payload.total_pages;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // 🔹 Add user
      .addCase(addUser.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(addUser.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // 🔹 Edit user
      .addCase(editUser.fulfilled, (state, action) => {
        const index = state.list.findIndex((u) => u.id === action.payload.id);
        if (index >= 0) state.list[index] = action.payload;
      })
      .addCase(editUser.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // 🔹 Remove user
      .addCase(removeUser.fulfilled, (state, action) => {
        state.list = state.list.filter((u) => u.id !== action.payload);
      })
      .addCase(removeUser.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default usersSlice.reducer;
