import { configureStore } from "@reduxjs/toolkit";
import serviceReducer from "./Features/ServiceSlice";
import bookingReducer from "./Features/BookingSlice";
import postReducer from "./Features/PostSlice";
import userReducer from "./Features/UserSlice";

export const store = configureStore({
  reducer: {
    users: userReducer,
    bookings: bookingReducer,
    services: serviceReducer,
    posts: postReducer,
  },
});
