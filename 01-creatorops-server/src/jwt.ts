import { errors, jwtVerify } from "jose";

export const mcpEndpoint = new URL("http://127.0.0.1:3000/mcp");
export const readScope = "creatorops:read";
export const tokenIssuer = "creatorops-demo";
export const tokenAlgorithm = "HS256";

export function loadSigningKey(): Uint8Array {
  const key = new TextEncoder().encode(
    process.env.CREATOROPS_JWT_SECRET?.trim(),
  );
  if (key.byteLength < 32) {
    throw new Error(
      "Set CREATOROPS_JWT_SECRET to a random secret of at least 32 bytes.",
    );
  }
  return key;
}

export async function verifyJwt(token: string, key: Uint8Array) {
  const { payload } = await jwtVerify(token, key, {
    algorithms: [tokenAlgorithm],
    issuer: tokenIssuer,
    audience: mcpEndpoint.href,
    requiredClaims: ["exp", "sub"],
  });
  const { sub, exp, scope } = payload;
  if (typeof sub !== "string" || !sub || typeof exp !== "number") {
    throw new errors.JWTInvalid("Invalid JWT claims");
  }
  const scopes =
    typeof scope === "string" ? scope.split(" ").filter(Boolean) : [];
  return { subject: sub, expiresAt: exp, scopes };
}
