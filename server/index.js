import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import * as ENV from "./config.js";
import ServiceModel from "./Models/ServiceModel.js";
import BookingModel from "./Models/BookingModel.js";
import UserModel from "./Models/UserModel.js";
import PostModel from "./Models/PostModel.js";

dotenv.config();

const app = express();

const allowedOrigins = [process.env.CLIENT_URL, "http://localhost:3000"].filter(
  Boolean,
);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

const mongoURL = `mongodb+srv://${ENV.DB_USER}:${ENV.DB_PASSWORD}@${ENV.DB_CLUSTER}/${ENV.DB_NAME}?appName=SalonCluster`;

mongoose
  .connect(mongoURL)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB connection error ❌", err));

const defaultServices = [
  { name: "Hair Cut", price: 5 },
  { name: "Hair Color", price: 10 },
  { name: "Makeup", price: 15 },
  { name: "Manicure", price: 7 },
  { name: "Pedicure", price: 7 },
];

/* ================= USERS ================= */

app.post("/register", async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      role,
      phoneNumber,
      gender,
      dateOfBirth,
      address,
    } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const existing = await UserModel.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }

    const user = new UserModel({
      username,
      email,
      password,
      role: role || "user",
      phoneNumber,
      gender,
      dateOfBirth,
      address,
    });

    await user.save();
    return res.status(201).json({ user, msg: "User registered" });
  } catch (err) {
    console.log("register error:", err);
    return res.status(500).json({ error: "Error registering user" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: "Wrong password" });
    }

    return res.status(200).json({ user, message: "Success" });
  } catch (err) {
    console.log("login error:", err);
    return res.status(500).json({ error: "Error logging in" });
  }
});


app.put("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      "username",
      "phoneNumber",
      "gender",
      "dateOfBirth",
      "address",
    ];

    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.username !== undefined && !String(updates.username).trim()) {
      return res.status(400).json({ error: "Name is required" });
    }

    const user = await UserModel.findByIdAndUpdate(id, updates, { new: true });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ user, msg: "Profile updated" });
  } catch (err) {
    console.log("update user error:", err);
    return res.status(500).json({ error: "Error updating profile" });
  }
});

/* ================= SERVICES ================= */

app.post("/addService", async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ error: "Name and price are required" });
    }

    const service = new ServiceModel({ name, price });
    await service.save();
    return res.status(201).json({ service, msg: "Service added" });
  } catch (err) {
    console.log("add service error:", err);
    return res.status(500).json({ error: "Error adding service" });
  }
});

app.get("/services", async (req, res) => {
  try {
    let services = await ServiceModel.find();

    if (services.length === 0) {
      services = await ServiceModel.insertMany(defaultServices);
    }

    return res.json(services);
  } catch (err) {
    console.log("get services error:", err);
    return res.status(500).json({ error: "Error loading services" });
  }
});

/* ================= BOOKINGS ================= */

app.post("/addBooking", async (req, res) => {
  try {
    const {
      userId,
      username,
      email,
      serviceId,
      serviceName,
      price,
      date,
      time,
      location,
    } = req.body;

    if (!userId || !serviceName || !date || !time) {
      return res.status(400).json({ error: "Please fill all fields" });
    }

    const existing = await BookingModel.findOne({
      date,
      time,
      status: { $ne: "Rejected" },
    });
    if (existing) {
      return res.status(400).json({ error: "Time already booked" });
    }

    const booking = new BookingModel({
      userId,
      username,
      email,
      serviceId,
      serviceName,
      price,
      date,
      time,
      location,
      status: "Pending",
    });

    await booking.save();
    return res.status(201).json({ booking, msg: "Booking created" });
  } catch (err) {
    console.log("add booking error:", err);
    return res.status(500).json({ error: "Error creating booking" });
  }
});

app.get("/bookings", async (req, res) => {
  try {
    const { userId } = req.query;
    const query = {};

    if (userId) {
      query.userId = userId;
    }

    const bookings = await BookingModel.find(query).sort({ date: 1, time: 1 });
    return res.json(bookings);
  } catch (err) {
    console.log("get bookings error:", err);
    return res.status(500).json({ error: "Error loading bookings" });
  }
});

app.put("/updateBooking/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = ["date", "time", "status", "location"];
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const booking = await BookingModel.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    return res.json({ booking, msg: "Booking updated" });
  } catch (err) {
    console.log("update booking error:", err);
    return res.status(500).json({ error: "Error updating booking" });
  }
});

app.delete("/bookings/:id", async (req, res) => {
  try {
    const booking = await BookingModel.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    return res.json({ msg: "Booking deleted", booking });
  } catch (err) {
    console.log("delete booking error:", err);
    return res.status(500).json({ error: "Error deleting booking" });
  }
});

/* ================= REVIEWS ================= */

app.post("/savePost", async (req, res) => {
  try {
    const { postMsg, userId, username } = req.body;

    if (!postMsg || !postMsg.trim()) {
      return res.status(400).json({ error: "Review text is required" });
    }

    const post = new PostModel({
      postMsg,
      userId: userId || "",
      username: username || "Salon Client",
    });
    await post.save();
    return res.status(201).json({ post, msg: "Review saved" });
  } catch (err) {
    console.log("save post error:", err);
    return res.status(500).json({ error: "Error saving review" });
  }
});

app.get("/getPosts", async (req, res) => {
  try {
    const posts = await PostModel.find().sort({ _id: -1 });
    return res.json({ posts });
  } catch (err) {
    console.log("get posts error:", err);
    return res.status(500).json({ error: "Error loading reviews" });
  }
});

app.put("/likePost/:id", async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const post = await PostModel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Review not found" });
    }

    const likedUsers = post.likes?.users || [];
    const dislikedUsers = post.dislikes?.users || [];
    const alreadyLiked = likedUsers.includes(userId);
    const alreadyDisliked = dislikedUsers.includes(userId);

    if (alreadyLiked) {
      post.likes.users = likedUsers.filter((id) => id !== userId);
      post.likes.count = Math.max(0, (post.likes.count || 0) - 1);
    } else {
      post.likes.users = [...likedUsers, userId];
      post.likes.count = (post.likes.count || 0) + 1;

      if (alreadyDisliked) {
        post.dislikes.users = dislikedUsers.filter((id) => id !== userId);
        post.dislikes.count = Math.max(0, (post.dislikes.count || 0) - 1);
      }
    }

    await post.save();
    return res.json({ post });
  } catch (err) {
    console.log("like post error:", err);
    return res.status(500).json({ error: "Error liking review" });
  }
});

app.put("/dislikePost/:id", async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const post = await PostModel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Review not found" });
    }

    const likedUsers = post.likes?.users || [];
    const dislikedUsers = post.dislikes?.users || [];
    const alreadyLiked = likedUsers.includes(userId);
    const alreadyDisliked = dislikedUsers.includes(userId);

    if (alreadyDisliked) {
      post.dislikes.users = dislikedUsers.filter((id) => id !== userId);
      post.dislikes.count = Math.max(0, (post.dislikes.count || 0) - 1);
    } else {
      post.dislikes.users = [...dislikedUsers, userId];
      post.dislikes.count = (post.dislikes.count || 0) + 1;

      if (alreadyLiked) {
        post.likes.users = likedUsers.filter((id) => id !== userId);
        post.likes.count = Math.max(0, (post.likes.count || 0) - 1);
      }
    }

    await post.save();
    return res.json({ post });
  } catch (err) {
    console.log("dislike post error:", err);
    return res.status(500).json({ error: "Error disliking review" });
  }
});


app.delete("/deletePost/:id", async (req, res) => {
  try {
    const post = await PostModel.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Review not found" });
    }

    return res.json({ msg: "Review deleted", post });
  } catch (err) {
    console.log("delete post error:", err);
    return res.status(500).json({ error: "Error deleting review" });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server running at port ${port} 🚀`);
});
