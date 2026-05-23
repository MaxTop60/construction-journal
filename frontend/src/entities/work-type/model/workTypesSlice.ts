import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '@/shared/api/base';

export interface WorkType {
  id: number;
  name: string;
  unit: string;
}

interface WorkTypesState {
  items: WorkType[];
  loading: boolean;
}

const initialState: WorkTypesState = {
  items: [],
  loading: false,
};

export const fetchWorkTypes = createAsyncThunk(
  'workTypes/fetch',
  async () => {
    const response = await api.get('/work-types/');
    return response.data;
  }
);

const workTypesSlice = createSlice({
  name: 'workTypes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkTypes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWorkTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWorkTypes.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default workTypesSlice.reducer;