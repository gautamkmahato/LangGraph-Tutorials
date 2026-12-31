
import "dotenv/config";

import { ChatOpenRouter } from "@langchain/openrouter";

const apiKey = process.env.OPENROUTER_API_KEY;

if (!apiKey) {
  throw new Error("OPENROUTER_API_KEY is missing in .env");
}

export const llm = new ChatOpenRouter({
  model: process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini",
  apiKey,
  temperature: 0,
});

console.log("OpenRouter LLM initialized successfully!");
