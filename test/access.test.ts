import { exportJWK, generateKeyPair, SignJWT, createLocalJWKSet } from "jose";
import { expect, test } from "vitest";
import { verifyAccessJwt } from "../lib/access";

const teamDomain = "team.example.cloudflareaccess.com";
const audience = "aud-123";

async function setup() {
  const { publicKey, privateKey } = await generateKeyPair("RS256");
  const jwk = { ...(await exportJWK(publicKey)), alg: "RS256", kid: "k1" };
  const getKey = createLocalJWKSet({ keys: [jwk] });
  const sign = (claims: { iss?: string; aud?: string; exp?: string } = {}) =>
    new SignJWT({ email: "me@example.com" })
      .setProtectedHeader({ alg: "RS256", kid: "k1" })
      .setIssuer(claims.iss ?? `https://${teamDomain}`)
      .setAudience(claims.aud ?? audience)
      .setExpirationTime(claims.exp ?? "5m")
      .sign(privateKey);
  return { getKey, sign };
}

test("有效的 Access JWT 通過驗證", async () => {
  const { getKey, sign } = await setup();
  expect(
    await verifyAccessJwt(await sign(), { teamDomain, audience, getKey }),
  ).toBe(true);
});

test("缺少 token、audience 或 issuer 不符、已過期、簽章不符都被拒絕", async () => {
  const { getKey, sign } = await setup();
  const other = await setup();
  const options = { teamDomain, audience, getKey };

  expect(await verifyAccessJwt(null, options)).toBe(false);
  expect(await verifyAccessJwt("garbage", options)).toBe(false);
  expect(await verifyAccessJwt(await sign({ aud: "other" }), options)).toBe(
    false,
  );
  expect(
    await verifyAccessJwt(
      await sign({ iss: "https://evil.example.com" }),
      options,
    ),
  ).toBe(false);
  expect(await verifyAccessJwt(await sign({ exp: "-1m" }), options)).toBe(
    false,
  );
  expect(await verifyAccessJwt(await other.sign(), options)).toBe(false);
});
