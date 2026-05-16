import { create } from "zustand";

export const UseUserDataStore = create((set) => ({
  userData: JSON.parse(localStorage.getItem("userData")) || null,

    userDataSet: (userData) => {
    localStorage.setItem("userData", JSON.stringify(userData));
    set({ userData }); // 🔥 أهم سطر
  },
}));
