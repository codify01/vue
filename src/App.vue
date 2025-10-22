<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 font-sans">

    <!-- Router outlet: render views here -->
      <router-view />
    </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'
import EventInteractions from './components/EventInteractions.vue'

const newsletterForm = ref({ name: '', email: '' })

const submitNewsletter = async () => {
  try {
    const response = await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newsletterForm.value)
    })
    if (response.ok) {
      newsletterForm.value = { name: '', email: '' }
      alert('Successfully subscribed to newsletter!')
    }
  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
  }
}

// Global interactive state provided to child views
const selectedEvent = ref(null)
function openEvent(ev) { selectedEvent.value = ev }
function closeEvent() { selectedEvent.value = null }

provide('selectedEvent', selectedEvent)
provide('openEvent', openEvent)
provide('closeEvent', closeEvent)

// Minimal ads state so top/bottom ads still show on App layout.
const ads = ref({})
onMounted(async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000')
    if (!res.ok) return
    const data = await res.json()
    const adList = data.ads || []
    ads.value = {
      top: adList.find(a => a.position === 'top'),
      bottom: adList.find(a => a.position === 'bottom')
    }
  } catch (e) {
    // ignore
  }
})
</script>

<style>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Animations */
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

.animate-fade-in { animation: fadeIn 1s ease-out; }
.animate-slide-up { animation: slideUp 1.2s ease-out; }
</style>
