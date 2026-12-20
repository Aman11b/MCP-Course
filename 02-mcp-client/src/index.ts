import {
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client";
import { creatorOpsConnection, show } from "./setup.ts";

const { endpoint, token } = creatorOpsConnection();

const client = new Client({ name: "creatorops-cli", version: "1.0.0" });
const transport = new StreamableHTTPClientTransport(endpoint, {
  requestInit: {
    headers: { Authorization: `Bearer ${token}` },
    redirect: "error",
  },
});

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  const { resources } = await client.listResources();
  const { prompts } = await client.listPrompts();

  show(
    "Tools",
    tools.map((tool) => tool.name),
  );
  show(
    "Resources",
    resources.map((resource) => resource.uri),
  );
  show(
    "Prompts",
    prompts.map((promptItem) => promptItem.name),
  );

  const ideas = await client.callTool({
    name: "list_content_ideas",
    arguments: { category: "backend", maxDifficulty: "intermediate" },
  });

  if (ideas.isError) throw new Error("idea lookup failed");
  show("Ideas", ideas.structuredContent ?? ideas.content);

  const guidelines = await client.readResource({
    uri: "creatorops://guidelines/editorial",
  });
  show("GuideLines", guidelines.contents);

  const prompt = await client.getPrompt({
    name: "plan_next_video",
    arguments: {
      focusArea: "ai",
    },
  });

  show("Prompt", prompt.messages);
} finally {
  await client.close();
}
