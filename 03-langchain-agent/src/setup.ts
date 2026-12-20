import { type BaseMessage, ToolMessage } from "@langchain/core/messages";

export function creatorOpsConnection() {
  const token = process.env.CREATOROPS_READ_TOKEN?.trim();
  if (!token)
    throw new Error("Set CREATOROPS_READ_TOKEN in the environment or .env.");

  const endpoint = new URL(
    process.env.CREATOROPS_MCP_URL ?? "http://127.0.0.1:3000/mcp",
  );
  return { endpoint, token };
}

export function modelOptions() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey)
    throw new Error("Set GEMINI_API_KEY in the environment or .env.");
  return {
    apiKey,
    model: process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite",
  };
}

export const systemPrompt =
  "List CreatorOps ideas, then get a launch brief using the requested days. Recommend an idea only if the brief says it fits.";
export const task =
  "Pick a backend video I can prep and record in five days. Include its recording hours and prep assets.";

export function showRun(messages: BaseMessage[]) {
  const results = messages.filter(ToolMessage.isInstance);
  const trace = results.map(({ name, status }) => ({
    tool: name,
    status: status ?? "success",
  }));
  console.log("Tool results:", trace);
  for (const brief of results.filter(
    (result) => result.name === "creatorops_get_launch_brief",
  )) {
    console.log("Launch brief:", brief.text);
  }
  console.log("Recommendation:", messages.at(-1)?.text);
}
