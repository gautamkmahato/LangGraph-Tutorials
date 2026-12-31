
import { AIMessage } from "@langchain/core/messages";
import { AgentStateType } from "./utils/state.js";

// ----------------------------------
// Should Continue Function
// ----------------------------------

export function shouldContinue(
  state: AgentStateType
): "tools" | "end" {

  const messages = state.messages;
  const lastMessage = messages[messages.length - 1];


  // Check if last message is an AI message
  if (lastMessage instanceof AIMessage) {

    // Check whether AI requested tools
    if (lastMessage.tool_calls && lastMessage.tool_calls.length > 0) {
      console.log("Tool call detected!");

      return "tools";
    }
  }

  // If no tool calls, end execution
  console.log("No tool calls. Ending graph...");

  return "end";
}
