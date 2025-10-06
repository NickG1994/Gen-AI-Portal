<template>
  <header class="header-bar">
    <div class="logo">
      <h1>AI Image Generator</h1>
    </div>
    <nav class="nav-links">
      <NuxtLink to="/">Home</NuxtLink>
      <NuxtLink to="/gallery">Gallery</NuxtLink>
      <NuxtLink to="/admin">Admin</NuxtLink>
    </nav>
    <div class="user-info">
      <Badge variant="default">100 Credits</Badge>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { Badge } from '@/components/ui/badge';
</script>

<style scoped>
.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1e293b;
  color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.logo h1 {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
}

.nav-links a:hover {
  text-decoration: underline;
}

.user-info {
  display: flex;
  align-items: center;
}
</style>