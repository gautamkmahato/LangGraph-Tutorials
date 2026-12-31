
import "dotenv/config";
import { HumanMessage } from "@langchain/core/messages";
import { graph } from "./graph.js";


// ----------------------------------
// Main Function
// ----------------------------------

async function main() {

  console.log("\nStarting LangGraph Agent...\n");

  // User input
  const userInput = "Multiply 25 by 4 and then add 50.";

  // Invoke graph
  const result = await graph.invoke(
    {
      messages: [
        new HumanMessage(userInput),
      ],
    },

    {
      recursionLimit: 10,
    }

  );


  // ----------------------------------
  // Display Final Messages
  // ----------------------------------

  console.log("\n========== FINAL OUTPUT ==========\n");

  for (const message of result.messages) {

    console.log(`\n${message.getType().toUpperCase()}:`);
    console.log(message.content);

    if (
      "tool_calls" in message &&
      Array.isArray(message.tool_calls) &&
      message.tool_calls.length > 0
    ) {
      console.log("Tool Calls:", message.tool_calls);
    }
  }

}


// ----------------------------------
// Run Application
// ----------------------------------

main().catch((error) => {

  console.error("Error running agent:", error);

  process.exitCode = 1;

});
