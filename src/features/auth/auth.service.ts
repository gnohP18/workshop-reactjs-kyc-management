import { api } from "../../api/axios";

export const authService = {
  login: async (username: string, password: string, expiresInMins: number = 30) =>
    await api.post('/auth/login', { username, password, expiresInMins })
} 