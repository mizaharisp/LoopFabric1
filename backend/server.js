const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
require('dotenv').config();

const { analyzeGarment } = require("./aiengine");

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
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// --------------------
// Start server
// --------------------
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
