import { defineStore } from 'pinia'
import { api } from '~/plugins/useAxios';

export interface AuthState {
  isAuthenticated: boolean;
  userName: string;
  password: string;
  userEmail: string;
  userRole: string;
  token: string;
  isLoading: boolean;
  error: string | null;
}

export const useMyAuthStore = defineStore('myAuthStore', {
  state: (): AuthState => ({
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
    async login() {
      this.isLoading = true;
      try {
        console.log('Attempting login with:', this.userName, this.password);
        const response = await api.get('/login', {
          params: {
            username: this.userName,
            password: this.password,
          },
        });
        

      console.log('Login response:', response.data);
      if(response.data && response.data.error) {
          this.isAuthenticated = false;
          console.error('Login failed:', response.data.error);
          return;
        }


      if (response.data && response.data.found == true) {
          console.log('Login successful, setting isAuthenticated to true');
          this.isAuthenticated = true;
        }

        
        this.token = response.data?.token ?? '';
        this.error = null;
        console.log('Login response:', response.data);
      } catch (err) {
        this.error = (err as any)?.message ?? String(err);
      } finally {
        this.isLoading = false;
      }

    },

    logout() {

    }
  }
});
