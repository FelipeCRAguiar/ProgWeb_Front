
import { api } from "@/lib/api";

export interface User {
  id: number;
  username: string;
  email: string;
  phone: string | null;
  profile: string;
  status: string;
  birthday: string;
}

export async function getUsers(
  page = 1,
  limit = 10,
  profile?: string,
  status?: string
): Promise<User[]> {
  const response = await api.get<User[]>("/users", {
    params: { page, limit, profile, status },
  });

  return response.data;
}
