import type { TokenStorage } from "../interfaces/tokenStorage";
import { BEARER_PREFIX, AUTH_HEADER } from "../constants";

export function createAuthHeaderMiddleware(tokenStorage: TokenStorage) {
  return () => {
    const tokens = tokenStorage.get();
    if (!tokens) return null;
    return {
      [AUTH_HEADER]: `${BEARER_PREFIX}${tokens.accessToken}`,
    } as Record<string, string>;
  };
}

