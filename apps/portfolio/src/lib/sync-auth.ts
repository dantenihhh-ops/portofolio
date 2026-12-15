import { createHash, timingSafeEqual } from "node:crypto";
import { SYNC_HEADER } from "@eco/shared";

/**
 * Verifies the `x-sync-secret` request header against `process.env.SYNC_SECRET`
 * using a constant-time SHA-256 digest comparison.
 */
export function verifySyncSecret(request: Request): boolean {
  const expected = process.env.SYNC_SECRET;
  const provided = request.headers.get(SYNC_HEADER);

  if (!expected || !provided) {
    return false;
  }

  const expectedDigest = createHash("sha256").update(expected, "utf8").digest();
  const providedDigest = createHash("sha256").update(provided, "utf8").digest();

  return timingSafeEqual(expectedDigest, providedDigest);
}
