export interface User {
  id: string;
  email: string;
  full_name: string;
  is_active: boolean;
}

export interface LoginCredentials {
  email: string;
  password?: string; // Could be optional if using other methods
}

export interface RegisterCredentials {
  email: string;
  password?: string;
  full_name?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}
