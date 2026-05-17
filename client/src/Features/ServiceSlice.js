import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

export const getServices = createAsyncThunk("services/getServices", async () => {
  const response = await axios.get(`${ENV.SERVER_URL}/services`);
  return response.data || [];
});

const serviceSlice = createSlice({
  name: "services",
  initialState: { services: [], isLoading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getServices.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getServices.fulfilled, (state, action) => {
        state.isLoading = false;
        state.services = action.payload || [];
      })
      .addCase(getServices.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default serviceSlice.reducer;
