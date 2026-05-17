import mongoose from "mongoose";

const ReactionSchema = new mongoose.Schema(
  {
    count: {
      type: Number,
      default: 0,
    },
    users: {
      type: [String],
      default: [],
    },
  },
  { _id: false },
);

const PostSchema = new mongoose.Schema(
  {
    postMsg: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      default: "",
    },
    username: {
      type: String,
      default: "Salon Client",
    },
    likes: {
      type: ReactionSchema,
      default: () => ({ count: 0, users: [] }),
    },
    dislikes: {
      type: ReactionSchema,
      default: () => ({ count: 0, users: [] }),
    },
  },
  { timestamps: true },
);

export default mongoose.model("posts", PostSchema);
