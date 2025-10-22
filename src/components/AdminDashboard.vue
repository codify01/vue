<template>
  <div class="p-6 space-y-6">
    <h2 class="text-2xl font-bold">Admin Dashboard</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Comments Management -->
      <div class="bg-white rounded-lg shadow p-4">
        <h3 class="font-semibold mb-3">Event Comments</h3>
        <div v-if="loadingComments" class="text-sm text-gray-500">Loading...</div>
        <div v-else class="space-y-3 max-h-96 overflow-auto">
          <div v-for="c in comments" :key="c.id" class="p-3 border rounded flex justify-between items-start">
            <div>
              <div class="font-semibold">{{ c.user_name }} <span class="text-xs text-gray-400">({{ c.email }})</span></div>
              <div class="text-sm text-gray-600">{{ c.comment }}</div>
              <div class="text-xs text-gray-400">Event: {{ c.event_id }} — Rating: {{ c.rating }}</div>
            </div>
            <div class="flex flex-col space-y-2">
              <button v-if="!c.is_approved" @click="approve(c.id)" class="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
              <span v-else class="px-3 py-1 bg-gray-200 rounded text-sm">Approved</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Ads Management -->
      <div class="bg-white rounded-lg shadow p-4">
        <h3 class="font-semibold mb-3">Advertisements</h3>
        <div v-if="loadingAds" class="text-sm text-gray-500">Loading...</div>
        <div v-else class="space-y-3 max-h-96 overflow-auto">
          <div v-for="ad in ads" :key="ad.id" class="p-3 border rounded flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <img :src="ad.image_url" class="w-20 h-12 object-cover rounded" />
              <div>
                <div class="font-semibold">{{ ad.title }}</div>
                <div class="text-xs text-gray-500">{{ ad.description }}</div>
              </div>
            </div>
            <div class="flex flex-col space-y-2">
              <button @click="toggleAd(ad.id)" :class="['px-3 py-1 rounded', ad.is_active ? 'bg-red-500 text-white' : 'bg-green-600 text-white']">
                {{ ad.is_active ? 'Disable' : 'Enable' }}
              </button>
              <a :href="ad.link_url" target="_blank" class="text-sm text-blue-500">Visit</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const comments = ref([])
const ads = ref([])
const loadingComments = ref(true)
const loadingAds = ref(true)

const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY || ''

async function loadComments() {
  loadingComments.value = true
  try {
    const res = await fetch('/admin/comments', { headers: { 'X-ADMIN-KEY': ADMIN_KEY } })
    comments.value = await res.json()
  } catch (e) {
    console.error(e)
  } finally { loadingComments.value = false }
}

async function loadAds() {
  loadingAds.value = true
  try {
    const res = await fetch('/api/ads')
    ads.value = await res.json()
  } catch (e) {
    console.error(e)
  } finally { loadingAds.value = false }
}

async function approve(id) {
  try {
    await fetch(`/admin/comments/${id}/approve`, { method: 'POST', headers: { 'X-ADMIN-KEY': ADMIN_KEY } })
    await loadComments()
  } catch (e) { console.error(e) }
}

async function toggleAd(id) {
  try {
    await fetch(`/admin/ads/${id}/toggle`, { method: 'POST', headers: { 'X-ADMIN-KEY': ADMIN_KEY } })
    await loadAds()
  } catch (e) { console.error(e) }
}

onMounted(() => { loadComments(); loadAds(); })
</script>

<style scoped>
</style>