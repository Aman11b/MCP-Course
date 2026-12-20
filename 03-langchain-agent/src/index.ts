import { ChatGoogle } from "@langchain/google";
import {
  creatorOpsConnection,
  modelOptions,
  showRun,
  systemPrompt,
  task,
} from "./setup.ts";
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

const { token, endpoint } = creatorOpsConnection();
const model = new ChatGoogle(modelOptions());

const adapter = new MCPAdapter({
  servers: {
    creatorops: {
      url: endpoint.href,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  },
});

try {
  const tools = await adapter.listTools();
  console.log("tools:", tools.map((tool) => tool.name).join(", "));

  const agent = createAgent({ model, tools, systemPrompt });

  const { messages } = await agent.invoke({
    messages: [{ role: "user", content: task }],
  });

  showRun(messages);
} finally {
  await adapter.close();
}
