import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

const initialState = {
  posts: [],
  isLoading: false,
  isError: false,
  errorMessage: "",
};

export const addPost = createAsyncThunk("posts/addPost", async (data) => {
  const response = await axios.post(`${ENV.SERVER_URL}/savePost`, data);
  return response.data.post;
});

export const getPosts = createAsyncThunk("posts/getPosts", async () => {
  const response = await axios.get(`${ENV.SERVER_URL}/getPosts`);
  return response.data.posts || [];
});

export const likePost = createAsyncThunk("posts/likePost", async ({ id, userId }) => {
  const response = await axios.put(`${ENV.SERVER_URL}/likePost/${id}`, { userId });
  return response.data.post;
});

export const dislikePost = createAsyncThunk("posts/dislikePost", async ({ id, userId }) => {
  const response = await axios.put(`${ENV.SERVER_URL}/dislikePost/${id}`, { userId });
  return response.data.post;
});

export const deletePost = createAsyncThunk("posts/deletePost", async (id, { rejectWithValue }) => {
  try {
    await axios.delete(`${ENV.SERVER_URL}/deletePost/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(
      error.response?.data || { error: "Failed to delete review" }
    );
  }
});

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPosts.fulfilled, (state, action) => {
        state.posts = action.payload || [];
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) state.posts[index] = action.payload;
      })
      .addCase(dislikePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) state.posts[index] = action.payload;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter((p) => p._id !== action.payload);
      });
  },
});

export default postSlice.reducer;
