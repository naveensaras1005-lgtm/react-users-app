import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsers, createUser, updateUser, deleteUser, User } from '../../api/api';
interface UsersState { list: User[]; loading: boolean; page: number; totalPages: number; }
export const getUsers = createAsyncThunk('users/getUsers', async (page: number) => { const res = await fetchUsers(page); return res.data; });
export const addUser = createAsyncThunk('users/addUser', async (user: User) => { const res = await createUser(user); return res.data; });
export const editUser = createAsyncThunk('users/editUser', async ({ id, data }: { id: number; data: User }) => { const res = await updateUser(id, data); return res.data; });
export const removeUser = createAsyncThunk('users/removeUser', async (id: number) => { await deleteUser(id); return id; });
const initialState: UsersState = { list: [], loading: false, page: 1, totalPages: 1 };
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => { state.loading = true; })
      .addCase(getUsers.fulfilled, (state, action) => { state.loading = false; state.list = action.payload.data; state.page = action.payload.page; state.totalPages = action.payload.total_pages; })
      .addCase(addUser.fulfilled, (state, action) => { state.list.push(action.payload); })
      .addCase(editUser.fulfilled, (state, action) => { const index = state.list.findIndex((u) => u.id === action.payload.id); if (index >= 0) state.list[index] = action.payload; })
      .addCase(removeUser.fulfilled, (state, action) => { state.list = state.list.filter((u) => u.id !== action.payload); });
  },
});
export default usersSlice.reducer;