import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { api } from '@/shared/api/base';

export interface WorkRecord {
  id: number;
  date: string;
  work_type: number;
  work_type_name: string;
  work_type_unit: string;
  quantity: number;
  executor_name: string;
}

interface RecordsState {
  items: WorkRecord[];
  loading: boolean;
  error: string | null;
}

const initialState: RecordsState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchRecords = createAsyncThunk(
  'records/fetch',
  async () => {
    const response = await api.get('/records/');
    return response.data;
  }
);

export const addRecord = createAsyncThunk(
  'records/add',
  async (record: Omit<WorkRecord, 'id' | 'work_type_name' | 'work_type_unit'>) => {
    const response = await api.post('/records/', record);
    return response.data;
  }
);

export const deleteRecord = createAsyncThunk(
  'records/delete',
  async (id: number) => {
    await api.delete(`/records/${id}/`);
    return id;
  }
);

export const updateRecord = createAsyncThunk(
  'records/update',
  async ({ id, data }: { id: number; data: Partial<WorkRecord> }) => {
    const response = await api.put(`/records/${id}/`, data);
    return response.data;
  }
);

const recordsSlice = createSlice({
  name: 'records',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecords.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRecords.fulfilled, (state, action: PayloadAction<WorkRecord[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRecords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      })
      .addCase(addRecord.fulfilled, (state, action: PayloadAction<WorkRecord>) => {
        state.items.unshift(action.payload);
      })
      .addCase(deleteRecord.fulfilled, (state, action: PayloadAction<number>) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      })
      .addCase(updateRecord.fulfilled, (state, action: PayloadAction<WorkRecord>) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
  },
});

export default recordsSlice.reducer;