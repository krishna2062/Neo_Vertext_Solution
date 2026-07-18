export type AuthUser = {
  username: string;
  displayName: string;
  role: string;
  permissions?: string[];
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  issuedAt: number;
  user: AuthUser;
};

