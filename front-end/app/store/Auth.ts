import { defineStore } from 'pinia'

export const useMyAuthStore = defineStore('myAuthStore',{
  state: () => ({ 
    isAuthenticated: false,
    userName: '',
    password: '',
    userEmail: '',
    userRole: '',
    token: '',
    isLoading: false,
    error: null,
  }),
  actions: {
    login() {
      this.isAuthenticated = true;
    },
    logout() {

    }
  }
})
