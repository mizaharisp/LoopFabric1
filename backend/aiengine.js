const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");
const path = require("path");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is not set");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeGarment({ imagePath, fabric, condition }) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // Read the image file
  const imageBuffer = fs.readFileSync(imagePath);
  const ext = path.extname(imagePath).toLowerCase();
  let mimeType = "image/jpeg";
  if (ext === ".png") mimeType = "image/png";
  else if (ext === ".gif") mimeType = "image/gif";
  // add more if needed

  const image = {
    inlineData: {
      data: imageBuffer.toString("base64"),
      mimeType
    }
  };

  const prompt = `I have a ${fabric} item in ${condition} condition shown in this image. Give me 3 creative DIY upcycling ideas.`;

  const result = await model.generateContent([prompt, image]);
  const response = await result.response;
  const text = response.text();

  // Parse the response into suggestions
  const suggestions = text
    .split("\n")
    .filter(line => line.trim())
    .map(line => line.replace(/^\d+\.\s*/, "").trim())
    .filter(line => line);

  return {
    sustainabilityScore: 80, // Placeholder
    bestUse: "AI-generated upcycling ideas",
    suggestions
  };
}

module.exports = { analyzeGarment };
