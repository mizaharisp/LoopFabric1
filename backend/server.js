const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
require('dotenv').config();

const fs = require('fs');

const app = express();
const PORT = 5000;

// --------------------
// Middleware
// --------------------
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.get('/check', (req, res) => {
  res.send('Server is running');
});
app.use("/uploads", express.static("uploads"));

// --------------------
// Multer configuration
// --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// --------------------
// Routes
// --------------------

// Health check
app.get("/", (req, res) => {
  res.send("LoopFabric Backend Running");
});

// AI analyze route
app.post("/analyze", upload.single("image"), async (req, res) => {

  // 🔍 DEBUG LOGS (THIS IS WHAT I MEANT)
  console.log("📩 /analyze route hit");
  console.log("📦 req.body:", req.body);
  console.log("🖼 req.file:", req.file);

  try {
    const { analyzeGarment } = require("./aiengine");
    const { fabric, condition } = req.body;

    if (!req.file) {
      console.log("❌ No file received");
      return res.status(400).json({
        success: false,
        message: "Image not received"
      });
    }

    const imagePath = path.join(__dirname, "uploads", req.file.filename);
    const analysis = await analyzeGarment({ imagePath, fabric, condition });

    res.json({
      success: true,
      image: `/uploads/${req.file.filename}`,
      analysis
    });
  } catch (error) {
    console.error("🔥 Analyze error:", error);
    if (error.message.includes('GEMINI_API_KEY')) {
      return res.status(500).json({
        success: false,
        message: "GEMINI_API_KEY environment variable is not set. Please set it in the backend/.env file."
      });
    }
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// User registration
app.post('/register', (req, res) => {
  const { name, address, contact, username, password } = req.body;
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));

  if (users.find(user => user.username === username)) {
    return res.status(400).json({ success: false, message: 'Username already exists' });
  }

  const newUser = { name, address, contact, username, password };
  users.push(newUser);
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

  res.json({ success: true, message: 'Registration successful' });
});

// User login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});


// --------------------
// Start server
// --------------------
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
