import { env } from "cloudflare:workers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import type { JWTVerifyGetKey } from "jose";

export type AccessVerifyOptions = {
  teamDomain: string;
  audience: string;
  getKey: JWTVerifyGetKey;
};

export async function verifyAccessJwt(
  token: string | null | undefined,
  { teamDomain, audience, getKey }: AccessVerifyOptions,
): Promise<boolean> {
  if (!token) {
    return false;
  }
  try {
    await jwtVerify(token, getKey, {
      issuer: `https://${teamDomain}`,
      audience,
    });
    return true;
  } catch {
    return false;
  }
}

let remoteKeys: JWTVerifyGetKey | undefined;

function getRemoteKeys(teamDomain: string): JWTVerifyGetKey {
  remoteKeys ??= createRemoteJWKSet(
    new URL(`https://${teamDomain}/cdn-cgi/access/certs`),
  );
  return remoteKeys;
}

export async function isAdminAuthorized(headers: Headers): Promise<boolean> {
  if (import.meta.env.DEV) {
    return true;
  }
  return verifyAccessJwt(headers.get("cf-access-jwt-assertion"), {
    teamDomain: env.ACCESS_TEAM_DOMAIN,
    audience: env.ACCESS_AUD,
    getKey: getRemoteKeys(env.ACCESS_TEAM_DOMAIN),
  });
}
