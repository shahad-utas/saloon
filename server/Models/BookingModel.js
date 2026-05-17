import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
  username: String,
  email: String,
  serviceId: String,
  serviceName: String,
  price: Number,
  date: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  location: String,
  status: {
    type: String,
    default: "Pending",
  },
});

export default mongoose.model("bookings", BookingSchema);
