export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  active: boolean;
};

const TOKEN_KEY = "final_ipt_token";

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  window.localStorage.removeItem(TOKEN_KEY);
}

