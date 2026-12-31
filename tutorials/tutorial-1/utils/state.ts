
import { MessagesAnnotation } from "@langchain/langgraph";

// Define the agent state
export const AgentState = MessagesAnnotation;

// Export state type
export type AgentStateType = typeof AgentState.State;
