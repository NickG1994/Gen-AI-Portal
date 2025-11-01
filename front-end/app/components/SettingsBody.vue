<template>
  <div class="px-8 py-10 max-w-4xl mx-auto space-y-10">
    <!-- Profile Information -->
    <section class="bg-white/opacity-5 p-8 rounded-2xl border border-white/opacity-10 shadow-sm space-y-6">
      <h2 class="text-xl font-semibold mb-6 border-b border-white/opacity-10 pb-3 text-blue-700">Profile Information</h2>
      <div class="space-y-6">
        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">Full Name</label>
          <input
            v-model="user.name"
            type="text"
            placeholder="Enter your full name"
            class="w-full bg-white/opacity-10 border border-white/opacity-20 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">Email Address</label>
          <input
            v-model="user.email"
            type="email"
            placeholder="you@example.com"
            class="w-full bg-white/opacity-10 border border-white/opacity-20 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">Profile Picture</label>
          <div class="flex items-center gap-6">
            <img
              :src="user.avatar || '/default-avatar.png'"
              alt="Avatar"
              class="w-16 h-16 rounded-full border border-white/opacity-20 object-cover"
            />
            <input type="file" @change="onAvatarChange" class="text-sm text-white/80" />
          </div>
        </div>
      </div>
    </section>

    <!-- Divider -->
    <div class="h-px bg-white/opacity-10 shadow-sm"></div>

    <!-- Account Preferences -->
    <section class="bg-white/opacity-5 p-8 rounded-2xl border border-white/opacity-10 shadow-sm space-y-6">
      <h2 class="text-xl font-semibold mb-6 border-b border-white/opacity-10 pb-3">Account Preferences</h2>
      <div class="space-y-6">
        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">Language</label>
          <select
            v-model="settings.language"
            class="w-full bg-white/opacity-10 border border-white/opacity-20 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="pt">Portuguese</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">Theme</label>
          <select
            v-model="settings.theme"
            class="w-full bg-white/opacity-10 border border-white/opacity-20 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="system">System Default</option>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>

        <div class="flex items-center justify-between pt-2">
          <span class="text-sm font-medium text-white/90">Email Notifications</span>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="settings.notifications" class="sr-only peer" />
            <div
              class="w-12 h-6 bg-gray-600 rounded-full peer-checked:bg-blue-500 relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full"
            ></div>
          </label>
        </div>
      </div>
    </section>

    <!-- Divider -->
    <div class="h-px bg-white/opacity-10 shadow-sm"></div>

    <!-- Security -->
    <section class="bg-white/opacity-5 p-8 rounded-2xl border border-white/opacity-10 shadow-sm space-y-6">
      <h2 class="text-xl font-semibold mb-6 border-b border-white/opacity-10 pb-3">Security</h2>
      <div class="space-y-6">
        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">New Password</label>
          <input
            type="password"
            placeholder="Enter new password"
            v-model="security.newPassword"
            class="w-full bg-white/opacity-10 border border-white/opacity-20 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 text-white/90">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm new password"
            v-model="security.confirmPassword"
            class="w-full bg-white/opacity-10 border border-white/opacity-20 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>
    </section>

    <!-- Save / Reset -->
    <section class="flex justify-end gap-4 pt-4">
      <button
        @click="resetSettings"
        class="px-5 py-2.5 rounded-lg bg-white/opacity-10 hover:bg-white/opacity-20 border border-white/opacity-20 text-sm transition"
      >
        Reset
      </button>
      <button
        @click="saveSettings"
        class="px-5 py-2.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium transition"
      >
        Save Changes
      </button>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from "vue"

const user = reactive({
  name: "Dominic Gaona",
  email: "you@example.com",
  avatar: "",
})

const settings = reactive({
  language: "en",
  theme: "system",
  notifications: true,
})

const security = reactive({
  newPassword: "",
  confirmPassword: "",
})

function onAvatarChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) user.avatar = URL.createObjectURL(file)
}

function saveSettings() {
  console.log("User:", user)
  console.log("Settings:", settings)
  console.log("Security:", security)
}

function resetSettings() {
  user.name = "Dominic Gaona"
  user.email = "you@example.com"
  user.avatar = ""
  settings.language = "en"
  settings.theme = "system"
  settings.notifications = true
  security.newPassword = ""
  security.confirmPassword = ""
}
</script>

<style scoped>
section {
  backdrop-filter: blur(8px);
}
</style>
