<template>
  <div class="flex flex-col bg-gray-50 min-h-screen w-full justify-center items-center gap-24">
    <div class=""> 
      <h1 class="text-4xl font-bold text-gray-800 mb-2">Welcome Back!</h1>
      <p class="text-lg text-gray-600">Please login to your account to continue.</p>
    </div>
    <div class="">
      <h3>Login</h3>
      <input
        type="text"
        placeholder="Username"
        class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
      />
      <input
        type="password"
        placeholder="Password"
        class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
      />
      <button
        class="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition"
      >
        Login
      </button>
    </div>
    <div id="loginHeader" class="block">
      <p class="text-lg text-gray-600">Forgot Password no problem: <NuxtLink to="/ForgotPassword" class="text-gray-800 underline cursor-pointer">Recover Password Here!</NuxtLink></p>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style>

</style>