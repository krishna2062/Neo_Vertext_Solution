import type { AuthTokens } from "../types";

export type TokenStorage = {
  get(): AuthTokens | null;
  set(tokens: AuthTokens, remember: boolean): void;
  clear(): void;
};

