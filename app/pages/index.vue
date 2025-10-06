<template>
  <div class="flex min-h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside class="w-80 bg-white border-r p-6 flex flex-col gap-6 shadow-md">
      <Accordion type="multiple" class="w-full">
        <!-- Profile Section -->
        <AccordionItem value="profile">
          <AccordionTrigger>Profile</AccordionTrigger>
          <AccordionContent>
            <Card class="mb-4">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Manage your profile information</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <div>
                  <label class="block mb-1 font-medium">Username</label>
                  <Input v-model="profile.username" placeholder="Your username" />
                </div>
                <div>
                  <label class="block mb-1 font-medium">Email</label>
                  <Input v-model="profile.email" placeholder="Your email" />
                </div>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
        <!-- Security Section -->
        <AccordionItem value="security">
          <AccordionTrigger>Security</AccordionTrigger>
          <AccordionContent>
            <Card class="mb-4">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Update your password and security options</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <div>
                  <label class="block mb-1 font-medium">Password</label>
                  <Input v-model="security.password" type="password" placeholder="New password" />
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">2FA Enabled</span>
                  <Switch v-model="security.twoFA" />
                </div>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
        <!-- More Section -->
        <AccordionItem value="more">
          <AccordionTrigger>More</AccordionTrigger>
          <AccordionContent>
            <Card class="mb-4">
              <CardHeader>
                <CardTitle>More Settings</CardTitle>
                <CardDescription>Other preferences</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <div class="flex items-center justify-between">
                  <span class="font-medium">Dark Mode</span>
                  <Switch v-model="more.darkMode" />
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">Notifications</span>
                  <Switch v-model="more.notifications" />
                </div>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
        <!-- AI Settings Section -->
        <AccordionItem value="ai-settings">
          <AccordionTrigger>AI Settings</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardHeader>
                <CardTitle>AI Image Settings</CardTitle>
                <CardDescription>Customize your image generation</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <div>
                  <label class="block mb-1 font-medium">Prompt</label>
                  <Input v-model="prompt" placeholder="Describe your image..." />
                </div>
                <div>
                  <label class="block mb-1 font-medium">Style</label>
                  <Select v-model="style">
                    <SelectTrigger>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realistic">Realistic</SelectItem>
                      <SelectItem value="anime">Anime</SelectItem>
                      <SelectItem value="cartoon">Cartoon</SelectItem>
                      <SelectItem value="abstract">Abstract</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label class="block mb-1 font-medium">Image Size</label>
                  <Select v-model="size">
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="512x512">512x512</SelectItem>
                      <SelectItem value="768x768">768x768</SelectItem>
                      <SelectItem value="1024x1024">1024x1024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label class="block mb-1 font-medium">Seed</label>
                  <Input v-model="seed" type="number" min="0" placeholder="Random seed (optional)" />
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">High Quality</span>
                  <Switch v-model="highQuality" />
                </div>
                <div>
                  <label class="block mb-1 font-medium">CFG Scale</label>
                  <Slider v-model="cfgScaleArr" :min="1" :max="20" :step="0.5" />
                  <span class="text-xs text-gray-500">{{ cfgScaleArr[0] }}</span>
                </div>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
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
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'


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