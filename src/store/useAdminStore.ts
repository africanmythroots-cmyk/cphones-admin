import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
}

interface AdminState {
  adminUser: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: AdminUser, token: string) => void;
  logout: () => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      adminUser: null,
      token: null,
      isAuthenticated: false,
      login: (adminUser, token) => set({ adminUser, token, isAuthenticated: true }),
      logout: () => set({ adminUser: null, token: null, isAuthenticated: false }),
    }),
    {
      name: 'cphones-admin-store',
    }
  )
);
