import { api, type Params } from "../../api/axios";

export const UserService = {
  getListUser: async (params: Params) => await api.get('/users', params),
  getDetailUser: async (id: string) => await api.get(`/users/${id}`)
}