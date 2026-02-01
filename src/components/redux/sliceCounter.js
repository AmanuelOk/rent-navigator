// counterSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit';
import { getThunkData, getThunkRentalData} from '../utils/fetchData';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0, loading: true, error: null, stocks: [], rentDetails:[] },
  reducers: {
    increment: (state) => {
      state.value += 1;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getThunkData.fulfilled, (state, action) => {
        state.stocks = action.payload; // 👈 update store here
        state.loading = false;
      })
      .addCase(getThunkData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getThunkData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
      builder
      .addCase(getThunkRentalData.fulfilled, (state, action) => {
        state.rentDetails = action.payload; // 👈 update store here
        state.loading = false;
      })
      .addCase(getThunkRentalData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getThunkRentalData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;

// store.js

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
});
