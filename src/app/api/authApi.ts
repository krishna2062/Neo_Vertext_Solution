import { API_BASE_URL } from "./constants";
import { http } from "./http";

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  refreshToken: string;
  user: {
    id: number;
    username: string;
    email: string;
    roles: string[];
    [k: string]: any;
  };
};

export type RefreshTokenRequest = {
  token: string;
};

export const authApi = {
  login: (req: LoginRequest) => {
    return http.post<LoginResponse>(`${API_BASE_URL}/api/Auth/login`, req, null);
  },
  refreshToken: (req: RefreshTokenRequest) => {
    return http.post<LoginResponse>(`${API_BASE_URL}/api/Auth/refresh-token`, req, null);
  },
  logout: (accessToken: string) => {
    return http.post<{ message: string }>(`${API_BASE_URL}/api/Auth/logout`, undefined, accessToken);
  },
};

