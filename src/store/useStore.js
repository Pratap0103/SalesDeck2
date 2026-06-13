import { create } from 'zustand';

export const useStore = create((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  // Auth state
  isAuthenticated: localStorage.getItem('sms_auth') === 'true',
  login: () => {
    localStorage.setItem('sms_auth', 'true');
    set({ isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('sms_auth');
    set({ isAuthenticated: false });
  },
  
  // Theme state
  theme: 'light',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),

  // Basic User Profile
  user: {
    name: 'Admin User',
    role: 'Administrator',
    email: 'admin@salespro.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  },
  
  // Dummy data loading states (simulated)
  isLoading: false,
  setLoading: (status) => set({ isLoading: status }),
}));
