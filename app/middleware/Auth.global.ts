import { useMyAuthStore } from "~/store/Auth"
export default defineNuxtRouteMiddleware((to, from) => {
    const myAuthStore = useMyAuthStore();
    const { isAuthenticated } = storeToRefs(myAuthStore);
    console.log('Auth Middleware: Checking authentication status...');
    console.log('isAuthenticated:', isAuthenticated.value);
    if (!isAuthenticated.value && to.path !== '/Auth/Loginpage') {
        console.log('User not authenticated, redirecting to login page.');
        return navigateTo('/Auth/Loginpage');
    }
    if(isAuthenticated.value && to.path === '/Auth/Loginpage'){
        console.log('User already authenticated, redirecting to home page.');
        return navigateTo('/');
    }
})
