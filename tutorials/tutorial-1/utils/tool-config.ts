
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { tools } from "../tools/tools.js";
import { llm } from "../../../src/config.js";

// ----------------------------------
// Bind tools with LLM
// ----------------------------------

export const llmWithTools = llm.bindTools(tools);

// ----------------------------------
// Create ToolNode
// ----------------------------------

export const toolNode = new ToolNode(tools);

console.log("Tools bound with LLM successfully!");
