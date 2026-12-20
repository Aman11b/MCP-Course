export function creatorOpsConnection() {
  const token = process.env.CREATOROPS_READ_TOKEN?.trim();
  if (!token)
    throw new Error("Set CREATOROPS_READ_TOKEN in the environment or .env.");

  const endpoint = new URL(
    process.env.CREATOROPS_MCP_URL ?? "http://127.0.0.1:3000/mcp",
  );
  const isLoopback = ["127.0.0.1", "localhost", "[::1]"].includes(
    endpoint.hostname,
  );
  if (
    endpoint.protocol !== "https:" &&
    !(endpoint.protocol === "http:" && isLoopback)
  ) {
    throw new Error("Use HTTPS for a non-local CreatorOps endpoint.");
  }
  return { endpoint, token };
}

export function show(label: string, value: unknown) {
  console.log(label);
  console.dir(value, { depth: null });
}
