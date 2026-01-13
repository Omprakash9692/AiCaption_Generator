const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateCaption(base64ImageFile, userPrompt) {

  const finalPrompt = userPrompt && userPrompt.trim() !== ""
    ? `
You are a social media caption writer.

Write ONLY ONE short social media caption for this image.

Style requested by user: ${userPrompt}

Rules:
- Do NOT describe the image like a report.
- Do NOT give multiple options.
- Do NOT explain anything.
- Caption must feel like something a human would post.
- Use emojis if suitable.
- Can include 2–4 hashtags.
- Keep it under 20 words.
`
    : `
You are a social media caption writer.

Write ONLY ONE short social media caption for this image.

Rules:
- Do NOT describe the image.
- Do NOT give multiple options.
- Do NOT explain anything.
- Make it catchy, aesthetic, and post-ready.
- Use emojis and 2–4 hashtags.
- Keep it under 20 words.
`;

  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: finalPrompt },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents,
  });

  return response.text;
}


module.exports = generateCaption;
