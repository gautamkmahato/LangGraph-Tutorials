
import { SystemMessage } from "@langchain/core/messages";
import { llmWithTools } from "./tool-config.js";
import { AgentStateType } from "./state.js";


// ----------------------------------
// Call Model Function
// ----------------------------------

export async function callModel(
  state: AgentStateType
) {

  console.log("\nCalling LLM...");

  const messages = state.messages;

  const response = await llmWithTools.invoke([

    new SystemMessage(
      `You are a helpful mathematical assistant.
       You have access to addition and multiplication tools.
       Use the tools whenever calculations are required.
       If multiple calculations are needed, call the
       appropriate tools in the correct order.
       After receiving tool results, explain the final answer.
       NOTE: You are not allowed to use any other tools.
       `
    ),

    ...messages,

  ]);

  console.log("LLM response received!");

  return {
    messages: [response],
  };
}
