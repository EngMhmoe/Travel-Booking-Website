//import create zustand
import { create } from "zustand";


//(1) => Token
export const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,

  login: (token) => {
    localStorage.setItem("token", token);
    set({ token }); // 🔥 أهم سطر
  },

//   logout: () => {
//     localStorage.removeItem("token");
//     set({ token: null });
//   },
}));