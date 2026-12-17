export interface AdminUser {
  id: string;
  email: string;
  password: string;
}

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "admin-1",
    email: "president@council.edu",
    password: "admin-password-1",
  },
  {
    id: "admin-2",
    email: "coordinator@council.edu",
    password: "admin-password-2",
  },
];
