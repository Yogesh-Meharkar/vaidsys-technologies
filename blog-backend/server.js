import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// ⭐ CONNECT MONGODB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ⭐ USER MODEL
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

// ⭐ BLOG MODEL
const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Blog = mongoose.model("Blog", blogSchema);

// ⭐ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is working 👍");
});

// ⭐ SIGNUP ROUTE
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const user = new User({ name, email, password });
    await user.save();
    res.json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ⭐ BLOG ROUTES

// Get all blogs
app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch blogs" });
  }
});

// Add new blog
app.post("/api/blogs", async (req, res) => {
  const { title, content, author } = req.body;

  try {
    const blog = new Blog({ title, content, author });
    await blog.save();
    res.json({ message: "Blog created successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to create blog" });
  }
});

// ⭐ START SERVER
app.listen(5000, () => console.log("Server running on port 5000"));