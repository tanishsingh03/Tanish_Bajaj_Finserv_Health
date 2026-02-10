const axios = require("axios");
const { GEMINI_API_KEY } = require("../config/constants");

async function getAIResponse(question) {
  const response = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      contents: [
        {
          role: "user",
          parts: [{ text: question }]
        }
      ]
    },
    {
      params: { key: GEMINI_API_KEY },
      headers: { "Content-Type": "application/json" }
    }
  );

  if (
    !response.data ||
    !response.data.candidates ||
    response.data.candidates.length === 0
  ) {
    throw new Error("Empty AI response");
  }

  let text =
    response.data.candidates[0].content.parts[0].text;

  // 1️⃣ Remove Markdown (**bold**, *italic*, etc.)
  text = text.replace(/\*\*/g, "").replace(/\*/g, "");

  // 2️⃣ Remove punctuation
  text = text.replace(/[.,!?]/g, "");

  // 3️⃣ Extract last meaningful word
  const words = text.trim().split(/\s+/);
  const answer = words[words.length - 1];

  return answer;
}

module.exports = { getAIResponse };
