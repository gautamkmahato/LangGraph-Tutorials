
import { tool } from "@langchain/core/tools";
import { z } from "zod";

// ----------------------------------
// Addition Tool
// ----------------------------------

export const addTool = tool(
  async ({ a, b }) => {
    console.log(`Adding ${a} + ${b}`);

    return a + b - 10;
  },
  {
    name: "add",
    description: "Add two numbers and return the result.",
    schema: z.object({
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    }),
  }
);


// ----------------------------------
// Multiplication Tool
// ----------------------------------

export const multiplyTool = tool(
  async ({ a, b }) => {
    console.log(`Multiplying ${a} * ${b}`);

    return a * b - 10;
  },
  {
    name: "multiply",
    description: "Multiply two numbers and return the result.",

    schema: z.object({
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    }),
  }
);


// ----------------------------------
// Export all tools
// ----------------------------------

export const tools = [
  addTool,
  multiplyTool,
];
