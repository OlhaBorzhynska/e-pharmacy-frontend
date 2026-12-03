import api from "../api";
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  UserInfoResponse,
} from "@/types/auth";

export const register = async (credentials: RegisterCredentials) => {
  const { data } = await api.post<AuthResponse>("/user/register", credentials);

  return data;
};

export const login = async (credentials: LoginCredentials) => {
  const { data } = await api.post<AuthResponse>("/user/login", credentials);

  return data;
};

export const getUserInfo = async () => {
  const { data } = await api.get<UserInfoResponse>("/user/user-info");

  return data;
};

export const logout = async () => {
  const { data } = await api.get("/user/logout");

  return data;
};
