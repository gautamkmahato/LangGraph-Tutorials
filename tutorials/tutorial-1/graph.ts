
import {StateGraph, START, END,} from "@langchain/langgraph";
import { AgentState } from "./utils/state.js";
import { callModel } from "./utils/llm.js";
import { toolNode } from "./utils/tool-config.js";
import { shouldContinue } from "./routing.js";


// ----------------------------------
// Create StateGraph
// ----------------------------------

const builder = new StateGraph(AgentState)

  // LLM node
  .addNode("call_model", callModel)
  .addNode("tools", toolNode)
  .addEdge(START, "call_model")
  .addConditionalEdges("call_model", shouldContinue, {
      tools: "tools",
      end: END,
    }
  )
  .addEdge("tools","call_model");


// ----------------------------------
// Compile Graph
// ----------------------------------

export const graph = builder.compile();

console.log("LangGraph compiled successfully!");
