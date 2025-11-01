<template>
  <header v-if="isAuthenticated" class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <a href="/" class="text-xl font-bold text-gray-800">MyLogo</a>
        </div>

        <!-- Navigation Links -->
        <nav class="hidden md:flex space-x-6">
          <a href="/" class="text-gray-700 hover:text-gray-900">Home</a>
          <a href="/about" class="text-gray-700 hover:text-gray-900">About</a>
          <a href="/services" class="text-gray-700 hover:text-gray-900">Services</a>
          <a href="/contact" class="text-gray-700 hover:text-gray-900">Contact</a>
        </nav>

        <!-- Right side (e.g., buttons) -->
        <div v-if="isAuthenticated" class="hidden md:flex items-center space-x-4">
          <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Sign In
          </button>
          <button class="px-4 py-2 border rounded hover:bg-gray-100">
            Sign Up
          </button>
        </div>
        <div v-else>

        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button @click="mobileMenuOpen = !mobileMenuOpen" class="text-gray-700 hover:text-gray-900 focus:outline-none">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-white shadow-md">
      <nav class="px-2 pt-2 pb-4 space-y-1">
        <a href="/" class="block px-3 py-2 rounded text-gray-700 hover:bg-gray-100">Home</a>
        <a href="/about" class="block px-3 py-2 rounded text-gray-700 hover:bg-gray-100">About</a>
        <a href="/services" class="block px-3 py-2 rounded text-gray-700 hover:bg-gray-100">Services</a>
        <a href="/contact" class="block px-3 py-2 rounded text-gray-700 hover:bg-gray-100">Contact</a>
        <button class="w-full px-3 py-2 mt-2 bg-blue-600 text-white rounded hover:bg-blue-700">Sign In</button>
        <button class="w-full px-3 py-2 mt-2 border rounded hover:bg-gray-100">Sign Up</button>
      </nav>
    </div>
  </header>
</template>

<script lang="ts" setup>
import {useMyAuthStore} from '~/store/Auth'
const myAuthStore = useMyAuthStore();
const {
  isAuthenticated
} = storeToRefs(myAuthStore)

const mobileMenuOpen = ref(false)
</script>

<style scoped>
/* Optional: smooth transition for mobile menu */
</style>
