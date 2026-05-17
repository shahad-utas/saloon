import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema({
  name: String,
  price: Number,
});

export default mongoose.model("services", ServiceSchema);
