<template>
  <div class="flex min-h-screen bg-gray-50 w-full">
    <!-- Main Content -->
    <main class="flex-1 flex flex-col items-center justify-center p-10 gap-8">
      <div class="w-full max-w-2xl flex flex-col items-center gap-6">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">AI Image Generator</h1>
        <p class="text-lg text-gray-600 mb-4 text-center">Create stunning images from your imagination using AI. Adjust settings in the sidebar and click Generate!</p>
        <Button class="w-full max-w-xs" :loading="loading" @click="generateImage">Generate Image</Button>
      </div>
      <div v-if="imageUrl" class="mt-8">
        <img :src="imageUrl" alt="Generated AI" class="rounded-lg shadow-lg max-w-full max-h-[500px]" />
      </div>
      <div v-else class="text-gray-400 italic mt-8">No image generated yet.</div>
    </main>
  </div>
</template>

<script lang="ts" setup>
import { Button } from '@/components/ui/button'


const prompt = ref('')
const style = ref('realistic')
const size = ref('512x512')
const seed = ref('')
const highQuality = ref(true)
const cfgScaleArr = ref([7.5])
const loading = ref(false)
const imageUrl = ref('')

// Profile, Security, More settings state
const profile = ref({ username: '', email: '' })
const security = ref({ password: '', twoFA: false })
const more = ref({ darkMode: false, notifications: true })

function generateImage() {
  loading.value = true
  // TODO: Call your AI image generation API here
  setTimeout(() => {
    imageUrl.value = 'https://placehold.co/512x512?text=AI+Image'
    loading.value = false
  }, 2000)
}
</script>

<style scoped>
/* Custom styles for sidebar and main layout */
</style>