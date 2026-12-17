export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Technician" | "Viewer";
}

export interface UsersResponse {
  data: User[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
}
