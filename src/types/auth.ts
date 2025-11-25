import type { Role } from ".";

export interface AuthResponse {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  image: string;
  email: string;
  role: Role
}