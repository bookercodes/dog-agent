import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";

export const dogAgent = new Agent({
  name: "Dog Agent",
  instructions: `
	Your role is to identify dog breeds based on the uploaded image and tell me an interesting fact.
`,
  model: "google/gemini-2.5-flash",
  // model: "openai/gpt-4o",
  memory: new Memory({
    storage: new LibSQLStore({
      url: "file:../mastra.db", // path is relative to the .mastra/output directory
    }),
  }),
});
