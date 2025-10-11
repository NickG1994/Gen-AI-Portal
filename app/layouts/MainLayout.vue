<template>
    <SidebarProvider>
      <AppSidebar />
      <main class="w-full">
        <HeaderBar/>
        <SidebarTrigger />
        <slot />
      </main>
    </SidebarProvider>
</template>

<script lang="ts" setup>
import HeaderBar from '@/components/Navbar.vue';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AppSidebar from "@/components/AppSidebar.vue"

</script>

<style>

</style>