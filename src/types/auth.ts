export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export interface AuthResponse {
  status: "success";
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface UserInfoResponse {
  status: "success";
  data: {
    user: User;
  };
}

export interface RegisterCredentials {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
