<script lang="ts" setup>

</script>

<template>
    <div class="flex min-h-screen bg-gray-50 w-full">
        <!-- Main Content -->
        <main class="flex-1 flex flex-col items-center justify-center p-10 gap-8">
        <div class="w-full max-w-2xl flex flex-col items-center gap-6">
            <h1 class="text-4xl font-bold text-gray-800 mb-2">History</h1>
            <p class="text-lg text-gray-600 mb-4 text-center">View your past generated images and their details.</p>
            <div class="w-full max-w-xs">
            <div class="bg-white rounded-lg shadow-md p-4 mb-4">
                <h2 class="text-xl font-semibold text-gray-800 mb-2">Image 1</h2>
                <p class="text-gray-600 mb-1">Prompt: A futuristic cityscape at sunset</p>
                <p class="text-gray-600 mb-1">Style: Realistic</p>
                <p class="text-gray-600 mb-1">Size: 512x512</p>
                <p class="text-gray-600 mb-1">Seed: 12345</p>
                <p class="text-gray-600 mb-1">High Quality: Yes</p>
                <p class="text-gray-600 mb-1">CFG Scale: 7.5</p>
                <img src="https://placehold.co/512x512?text=Generated+Image" alt="Generated Image" class="rounded-lg shadow-lg mt-4" />
            </div>
            <div class="bg-white rounded-lg shadow-md p-4 mb-4">
                <h2 class="text-xl font-semibold text-gray-800 mb-2">Image 2</h2>
                <p class="text-gray-600 mb-1">Prompt: A serene beach at sunrise</p>
                <p class="text-gray-600 mb-1">Style: Realistic</p>
                <p class="text-gray-600 mb-1">Size: 512x512</p>
                <p class="text-gray-600 mb-1">Seed: 67890</p>
                <p class="text-gray-600 mb-1">High Quality: No</p>
                <p class="text-gray-600 mb-1">CFG Scale: 5.0</p>
                <img src="https://placehold.co/512x512?text=Generated+Image" alt="Generated Image" class="rounded-lg shadow-lg mt-4" />
            </div>
            </div>
        </div>
        </main>
    </div>
</template>

<style scoped>
</style>