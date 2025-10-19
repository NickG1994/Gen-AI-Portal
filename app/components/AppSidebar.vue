<script setup lang="ts">
import { useMyAuthStore } from '~/store/Auth'
const useMyAuth = useMyAuthStore()
const {isAuthenticated} = storeToRefs(useMyAuth)
import { ref } from "vue"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const generateOpen = ref(false)
const libraryOpen = ref(false)

const mainItems = [{ title: "Dashboard", url: "/" }]
const libraryItems = [
  { title: "My Images", url: "/gallery" },
  { title: "History", url: "/history" },
]
const settingsItems = [{ title: "Settings", url: "/settings" }]

// AI generation settings
const model = ref("Stable Diffusion XL")
const imageSize = ref("1024x1024")
const steps = ref(30)
const cfgScale = ref(7.5)
const seed = ref("")
</script>

<template>
  <Sidebar v-if="isAuthenticated" class="flex flex-col h-full border-r bg-white shadow-sm">
    <!-- HEADER -->
    <header class="flex items-center gap-3 p-4 border-b shadow-sm">
      <svg width="36" height="36" viewBox="0 0 49 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M17 0C17.5523 0 18 0.447715 18 1V8.39648C18 8.61918 18.2693 8.7307 18.4268 8.57324L26.4141 0.585938C26.7891 0.210936 27.2978 7.97938e-05 27.8281 0H36.5859C36.8511 4.04019e-05 37.1055 0.105468 37.293 0.292969L40.293 3.29297C40.6834 3.68347 40.6834 4.31653 40.293 4.70703L36.4268 8.57324C36.2693 8.73073 36.3808 8.99997 36.6035 9H44.5859C44.8511 9.00004 45.1055 9.10547 45.293 9.29297L48.293 12.293C48.6834 12.6835 48.6834 13.3165 48.293 13.707L44.3535 17.6465C44.1583 17.8417 44.1583 18.1583 44.3535 18.3535L47.5859 21.5859C48.4914 22.4914 49 23.7195 49 25C49 26.2805 48.4913 27.5086 47.5859 28.4141L36.5859 39.4141C36.2109 39.7891 35.7022 39.9999 35.1719 40H32C31.4477 40 31 39.5523 31 39V31.6035C31 31.3808 30.7307 31.2693 30.5732 31.4268L22.5859 39.4141C22.2109 39.7891 21.7022 39.9999 21.1719 40H12.4141C12.1489 40 11.8945 39.8945 11.707 39.707L8.70703 36.707C8.31661 36.3165 8.31661 35.6835 8.70703 35.293L12.5732 31.4268C12.7307 31.2693 12.6192 31 12.3965 31H4.41406C4.1489 31 3.89453 30.8945 3.70703 30.707L0.707031 27.707C0.316606 27.3165 0.316607 26.6835 0.707031 26.293L4.64648 22.3535C4.8417 22.1583 4.8417 21.8417 4.64648 21.6465L1.41406 18.4141C0.508652 17.5086 0 16.2805 0 15C0 13.7195 0.508651 12.4914 1.41406 11.5859L12.4141 0.585938C12.7891 0.210936 13.2978 8.00463e-05 13.8281 0H17Z"
          fill="#297AFF"
        />
      </svg>
      <span class="font-semibold text-lg">AI Image Studio</span>
    </header>

    <!-- MAIN CONTENT -->
    <SidebarContent class="flex-1 overflow-y-auto">
      <!-- Main Section -->
      <SidebarGroup class="pb-3 mb-3 border-b border-gray-200 shadow-[inset_0_-2px_3px_-2px_rgba(0,0,0,0.1)]">
        <SidebarGroupLabel>Main</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in mainItems" :key="item.title">
              <SidebarMenuButton asChild>
                <NuxtLink :to="item.url" class="block px-2 py-1 hover:text-blue-600">
                  {{ item.title }}
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <!-- Generate Settings Section -->
      <SidebarGroup
        class="pb-3 mb-3 border-b border-gray-200 shadow-[inset_0_-2px_3px_-2px_rgba(0,0,0,0.1)]"
      >
        <SidebarGroupLabel
          @click="generateOpen = !generateOpen"
          class="cursor-pointer select-none flex justify-between items-center"
        >
          <span>Generate Settings</span>
          <span class="text-sm text-gray-400">{{ generateOpen ? "−" : "+" }}</span>
        </SidebarGroupLabel>

        <SidebarGroupContent v-if="generateOpen" class="space-y-3 mt-2 px-2">
          <!-- Model -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Model</label>
            <select
              v-model="model"
              class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Stable Diffusion XL</option>
              <option>Flux.1 Pro</option>
              <option>SD 1.5</option>
              <option>AnimeDiffusion</option>
            </select>
          </div>

          <!-- Image Size -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Image Size</label>
            <select
              v-model="imageSize"
              class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>512x512</option>
              <option>768x768</option>
              <option>1024x1024</option>
            </select>
          </div>

          <!-- Steps -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Steps</label>
            <input
              type="number"
              v-model="steps"
              min="1"
              max="150"
              class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <!-- CFG Scale -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">CFG Scale</label>
            <input
              type="number"
              step="0.1"
              min="1"
              max="15"
              v-model="cfgScale"
              class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <!-- Seed -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Seed (Optional)</label>
            <input
              type="text"
              v-model="seed"
              placeholder="Random if empty"
              class="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </SidebarGroupContent>
      </SidebarGroup>

      <!-- Library Section -->
      <SidebarGroup
        class="pb-3 mb-3 border-b border-gray-200 shadow-[inset_0_-2px_3px_-2px_rgba(0,0,0,0.1)]"
      >
        <SidebarGroupLabel
          @click="libraryOpen = !libraryOpen"
          class="cursor-pointer select-none flex justify-between items-center"
        >
          <span>Library</span>
          <span class="text-sm text-gray-400">{{ libraryOpen ? "−" : "+" }}</span>
        </SidebarGroupLabel>
        <SidebarGroupContent v-if="libraryOpen">
          <SidebarMenu>
            <SidebarMenuItem v-for="item in libraryItems" :key="item.title">
              <SidebarMenuButton asChild>
                <NuxtLink :to="item.url" class="block px-2 py-1 hover:text-blue-600">
                  {{ item.title }}
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <!-- Settings Section -->
      <SidebarGroup>
        <SidebarGroupLabel>Account</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in settingsItems" :key="item.title">
              <SidebarMenuButton asChild>
                <NuxtLink :to="item.url" class="block px-2 py-1 hover:text-blue-600">
                  {{ item.title }}
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <!-- FOOTER -->
    <footer class="p-4 border-t text-sm text-gray-500 bg-gray-50 shadow-[0_-2px_4px_rgba(0,0,0,0.05)]">
      <div>v1.0.0</div>
      <div class="text-gray-400">© 2025 AI Studio</div>
    </footer>
  </Sidebar>
</template>

<style scoped>
.SidebarGroupContent {
  transition: all 0.25s ease-in-out;
}
</style>
