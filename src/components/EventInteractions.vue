<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-4xl animate-modal">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- LEFT SIDE: COMMENTS -->
        <section v-if="event" class="p-6 border-r border-gray-100">
          <div class="flex justify-between items-start mb-4">
            <h2 class="text-2xl font-bold text-green-700">Event Comments</h2>
            <button @click="$emit('close')" class="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200">
              Close
            </button>
          </div>

          <!-- Comment Form -->
          <form @submit.prevent="submitComment" class="mb-6 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 ">Name</label>
                <input v-model="commentForm.user_name" type="text" required
                  class="mt-1 block w-full rounded-md border-gray-300 py-2 p-3 border shadow-sm focus:border-green-500 focus:ring-green-500" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 ">Email</label>
                <input v-model="commentForm.email" type="email" required
                  class="mt-1 block w-full rounded-md border-gray-300 py-2 p-3 border shadow-sm focus:border-green-500 focus:ring-green-500" />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Comment</label>
              <textarea v-model="commentForm.comment" rows="4" required
                class="mt-1 block w-full rounded-md border-gray-300 p-3 border shadow-sm focus:border-green-500 focus:ring-green-500"></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Rating</label>
              <div class="flex space-x-2 mt-1">
                <button v-for="star in 5" :key="star" type="button" @click="commentForm.rating = star"
                  class="text-2xl focus:outline-none"
                  :class="star <= commentForm.rating ? 'text-yellow-400' : 'text-gray-300'">★</button>
              </div>
            </div>

            <button type="submit"
              class="w-full bg-green-600 text-white px-4 py-2 cursor-pointer rounded-md hover:bg-green-700 transition">
              Submit Comment
            </button>
          </form>

          <!-- Comments List -->
          <div class="space-y-4">
            <div v-for="comment in eventComments" :key="comment.id" class="bg-gray-50 p-4 rounded-lg">
              <div class="flex justify-between items-start">
                <div>
                  <h4 class="font-semibold text-green-700">{{ comment.user_name }}</h4>
                  <p class="text-sm text-gray-500">{{ formatDate(comment.created_at) }}</p>
                </div>
                <div class="flex text-yellow-400">
                  <span v-for="n in (comment.rating || 0)" :key="n">★</span>
                </div>
              </div>
              <p class="mt-2 text-gray-700">{{ comment.comment }}</p>
            </div>
          </div>
        </section>

        <!-- RIGHT SIDE: SUBSCRIPTION -->
        <section class="p-6 bg-gray-50 rounded-r-2xl flex flex-col justify-between">
          <div class="text-center mb-8">
            <h2 class="text-2xl font-bold mb-2 text-gray-800">Subscribe to Our Newsletter</h2>
            <p class="text-gray-600 mb-4">Stay updated with the latest events and news!</p>

            <form @submit.prevent="submitNewsletter" class="space-y-4 max-w-sm mx-auto">
              <div>
                <input v-model="newsletterForm.name" type="text" placeholder="Your Name (Optional)"
                  class="w-full px-4 py-2 border py-4 rounded-md  border-gray-300 shadow-sm focus:ring-yellow-400 focus:border-yellow-400" />
              </div>
              <div>
                <input v-model="newsletterForm.email" type="email" required placeholder="Your Email Address"
                  class="w-full px-4 py-2 border py-4 rounded-md border-gray-300 shadow-sm focus:ring-yellow-400 focus:border-yellow-400" />
              </div>
              <button type="submit"
                class="w-full bg-yellow-400 text-gray-900 mt-24 cursor-pointer px-4 py-2 rounded-md font-semibold hover:bg-yellow-500 transition">
                Subscribe Now
              </button>
            </form>
          </div>

          <div class="text-center text-gray-400 text-sm">
            <p>&copy; {{ new Date().getFullYear() }} Your Event Platform. All rights reserved.</p>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  event: { type: Object, default: null }
})
defineEmits(['close'])

const event = props.event
const eventComments = ref([])
const advertisements = ref([])

const commentForm = ref({ user_name: '', email: '', comment: '', rating: 0 })
const newsletterForm = ref({ name: '', email: '' })

const fetchComments = async (eventId) => {
  try {
    if (!eventId) return
    const response = await fetch(`/api/events/${eventId}/comments`)
    const data = await response.json()
    eventComments.value = data
  } catch (error) {
    console.error('Error fetching comments:', error)
  }
}

const submitComment = async () => {
  try {
    const response = await fetch('/api/events/comments', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event_id: props.event?.id || props.event?.event_id || null, ...commentForm.value })
    })
    if (response.ok) {
      commentForm.value = { user_name: '', email: '', comment: '', rating: 0 }
      await fetchComments(props.event?.id || props.event?.event_id)
    }
  } catch (error) { console.error('Error submitting comment:', error) }
}

const submitNewsletter = async () => {
  try {
    const response = await fetch('/api/newsletter/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newsletterForm.value) })
    if (response.ok) { newsletterForm.value = { name: '', email: '' }; alert('Successfully subscribed to newsletter!') }
  } catch (error) { console.error('Error subscribing to newsletter:', error) }
}

const fetchAdvertisements = async () => {
  try { const response = await fetch('/api/ads'); const data = await response.json(); advertisements.value = data } catch (error) { console.error('Error fetching advertisements:', error) }
}

const trackAdClick = async (adId) => { try { await fetch(`/api/ads/${adId}/click`, { method: 'POST' }) } catch (error) { console.error('Error tracking ad click:', error) } }
const trackAdView = async (adId) => { try { await fetch(`/api/ads/${adId}/view`, { method: 'POST' }) } catch (error) { console.error('Error tracking ad view:', error) } }

const formatDate = (date) => new Date(date).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })

onMounted(() => { fetchAdvertisements(); if (props.event) fetchComments(props.event.id || props.event.event_id) })

watch(() => props.event, (nv) => { if (nv) fetchComments(nv.id || nv.event_id); else eventComments.value = [] })
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@keyframes modalIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-modal {
  animation: modalIn 0.3s ease-out;
}
</style>