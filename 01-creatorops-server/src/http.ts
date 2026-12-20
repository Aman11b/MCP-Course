import {
  createMcpExpressApp,
  requireBearerAuth,
} from "@modelcontextprotocol/express";

import { toNodeHandler } from "@modelcontextprotocol/node";

import { createMcpHandler } from "@modelcontextprotocol/server";
import { loadSigningKey, mcpEndpoint, readScope } from "./jwt.ts";
import { createCreatorOpsServer } from "./server.ts";
import { createJwtVerifier } from "./auth.ts";

const { hostname: host, port, pathname } = mcpEndpoint;

const app = createMcpExpressApp({ host });

const handleMcp = toNodeHandler(
  createMcpHandler(createCreatorOpsServer, {
    legacy: "stateless",
  }),
);

const requireReadAccess = requireBearerAuth({
  verifier: createJwtVerifier(loadSigningKey()),

  expectedResource: mcpEndpoint,

  requiredScopes: [readScope],
});

app.all(pathname, requireReadAccess, (request, response) =>
  handleMcp(request, response, request.body),
);

app.listen(Number(port), host, (error) => {
  if (error) throw error;

  console.error(`CreatorOps HTTP: ${mcpEndpoint.href}`);
});
