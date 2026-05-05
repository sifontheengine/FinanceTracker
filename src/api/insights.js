import OpenAI from "openai";

export default async function handler(req, res) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const { transactions } = req.body;

  const prompt = `
  Analyze this financial data and give short insights:
  ${JSON.stringify(transactions)}
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  res.status(200).json({
    insight: response.choices[0].message.content,
  });
}