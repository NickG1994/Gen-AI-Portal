<template>
    <SidebarProvider>
      <AppSidebar />
      <main class="w-full">
        <HeaderBar/>
        <SidebarTrigger v-if="isAuthenticated"/>
        <slot />
      </main>
    </SidebarProvider>
</template>

<script lang="ts" setup>
import HeaderBar from '@/components/Navbar.vue';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AppSidebar from "@/components/AppSidebar.vue"
import { useMyAuthStore } from '~/store/Auth'
const myAuthStore = useMyAuthStore();
const {  isAuthenticated
} = storeToRefs(myAuthStore)

</script>

<style>

</style>