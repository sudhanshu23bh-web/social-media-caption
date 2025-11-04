require('dotenv').config();
const { GoogleGenAI } = require("@google/genai");

// Make sure your .env contains:
// GEMINI_API_KEY=your_api_key
// GEMINI_PROJECT=your_project_id
// GEMINI_LOCATION=your_location (e.g., "us-central1")

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  project: process.env.GEMINI_PROJECT,
  location: process.env.GEMINI_LOCATION
});

async function generateCaption(base64ImageFile) {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { 
      text: "Generate a single, creative caption for this image. Include emojis in the caption and keep it short." 
    },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      systemInstruction: "You are a creative AI. Your response should be exactly one short caption that includes emojis. Do not generate multiple captions or extra text."
    }
  });

  return response.text; // This will be a single caption with emojis
}

module.exports = generateCaption;
