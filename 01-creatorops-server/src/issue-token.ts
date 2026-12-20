import { SignJWT } from "jose";
import {
  loadSigningKey,
  mcpEndpoint,
  readScope,
  tokenAlgorithm,
  tokenIssuer,
} from "./jwt.ts";

const access = process.argv[2];
if (access !== "read" && access !== "limited") {
  console.error("Usage: npm run --silent token -- read|limited");
  process.exitCode = 1;
} else {
  const token = await new SignJWT({ scope: access === "read" ? readScope : "" })
    .setProtectedHeader({ alg: tokenAlgorithm, typ: "JWT" })
    .setIssuer(tokenIssuer)
    .setAudience(mcpEndpoint.href)
    .setSubject(`demo-${access}`)
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(loadSigningKey());

  console.log(token);
}
