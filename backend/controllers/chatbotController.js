import { Configuration, OpenAIApi } from "openai";

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY, // Add this key to your .env file
});
const openai = new OpenAIApi(configuration);

export const handleChatbotRequest = async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await openai.createCompletion({
      model: "text-davinci-003", // Use the desired OpenAI model
      prompt: prompt,
      max_tokens: 200,
      temperature: 0.7,
    });

    res.json({ response: response.data.choices[0].text });
  } catch (error) {
    console.error("OpenAI Error:", error.message);
    res.status(500).json({ error: "OpenAI request failed" });
  }
};