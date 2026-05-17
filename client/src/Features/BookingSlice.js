import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

const initialState = {
  bookings: [],
  isLoading: false,
  isError: false,
  errorMessage: "",
};

export const createBooking = createAsyncThunk(
  "bookings/createBooking",
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${ENV.SERVER_URL}/addBooking`, bookingData);
      return response.data.booking || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { error: "Failed to create booking" }
      );
    }
  }
);

export const getBookings = createAsyncThunk(
  "bookings/getBookings",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${ENV.SERVER_URL}/bookings`, {
        params: userId ? { userId } : {},
      });
      return response.data || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { error: "Failed to load bookings" }
      );
    }
  }
);

export const updateBooking = createAsyncThunk(
  "bookings/updateBooking",
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${ENV.SERVER_URL}/updateBooking/${id}`, updates);
      return response.data.booking || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { error: "Failed to update booking" }
      );
    }
  }
);

export const deleteBooking = createAsyncThunk(
  "bookings/deleteBooking",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${ENV.SERVER_URL}/bookings/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { error: "Failed to delete booking" }
      );
    }
  }
);

const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookings.push(action.payload);
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload?.error || "Failed to create booking";
      })
      .addCase(getBookings.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })
      .addCase(getBookings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookings = action.payload || [];
      })
      .addCase(getBookings.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload?.error || "Failed to load bookings";
      })
      .addCase(updateBooking.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.bookings.findIndex((b) => b._id === updated._id);
        if (index !== -1) {
          state.bookings[index] = updated;
        }
      })
      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.bookings = state.bookings.filter((b) => b._id !== action.payload);
      });
  },
});

export default bookingSlice.reducer;
