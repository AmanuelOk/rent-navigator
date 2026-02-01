import axios from 'axios';

// features/users/userThunk.js
import { createAsyncThunk } from '@reduxjs/toolkit';
const axiosInstance = axios.create({
  baseURL: 'https://financialmodelingprep.com',
  timeout: 30000,
  params: { apikey: '5BttqVvIhUqMYBocaVoGiU004JzNMQ4g' }
});

export const fetchUser = async (ticker) => {
  const response = await axiosInstance.get(
    '/stable/governance-executive-compensation',
    {
      headers: { 'Content-Type': 'application/json' },
      params: { symbol: ticker ?? 'AAPL' }
    }
  );
  return response;
};
export const fetchRentalData = async () => {
  const response = await axios.get(
    'http://localhost:8083/home',
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  console.log(response.data)
  return response;
};

export const getThunkData = createAsyncThunk(
  'counterSlice/getThunkData',
  async (id, thunkAPI) => {
    try {
      const res = await fetchUser(id);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data);
    }
  }
);

export const getThunkRentalData = createAsyncThunk(
  'counterSlice/getThunkRentalData',
  async (id, thunkAPI) => {
    try {
      const res = await fetchRentalData();
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data);
    }
  }
);