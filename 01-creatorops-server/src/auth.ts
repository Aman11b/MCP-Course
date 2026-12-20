import {
  OAuthError,
  OAuthErrorCode,
  type OAuthTokenVerifier,
} from "@modelcontextprotocol/server";
import { mcpEndpoint, verifyJwt } from "./jwt.ts";
import { errors } from "jose";

export function createJwtVerifier(key: Uint8Array): OAuthTokenVerifier {
  return {
    async verifyAccessToken(token) {
      try {
        const { subject, expiresAt, scopes } = await verifyJwt(token, key);

        return {
          token,
          clientId: subject,
          expiresAt,
          scopes,
          resource: mcpEndpoint,
        };
      } catch (error) {
        if (error instanceof errors.JOSEError) {
          throw new OAuthError(
            OAuthErrorCode.InvalidToken,
            "Invalid or expired JWT token",
          );
        }

        throw error;
      }
    },
  };
}
