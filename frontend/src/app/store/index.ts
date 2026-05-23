import { configureStore } from '@reduxjs/toolkit';
import recordsReducer from '@/entities/work-record/model/recordsSlice';
import workTypesReducer from '@/entities/work-type/model/workTypesSlice';

export const store = configureStore({
  reducer: {
    records: recordsReducer,
    workTypes: workTypesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;