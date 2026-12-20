import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createCreatorOpsServer } from "./server.ts";

await serveStdio(createCreatorOpsServer);
