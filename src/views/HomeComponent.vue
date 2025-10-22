<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 font-sans">
    <!-- Header -->
    <header class="bg-green-700 text-white p-4 shadow-lg sticky top-0 z-10 animate-fade-in">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
        <div class="flex items-center space-x-4">
          <h1 class="text-3xl font-bold tracking-wide">
            Naija<span class="text-yellow-400">Pulse</span>
          </h1>
          <div class="relative">
            <input 
              type="search" 
              v-model="searchQuery" 
              @input="debounceSearch"
              placeholder="Search news..." 
              class="px-4 py-1 text-sm text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400 w-40 md:w-64"
            />
          </div>
        </div>
        <nav class="flex overflow-x-auto md:overflow-visible space-x-2 md:space-x-4 text-sm pb-2 md:pb-0 items-center">
          <button v-for="cat in categories" :key="cat"
            @click="filterCategory(cat)"
            class="px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap"
            :class="activeCategory === cat ? 'bg-yellow-400 text-green-900 font-bold shadow-md' : 'hover:bg-green-600'">
            {{ capitalize(cat) }}
          </button>
          <!-- Admin quick link -->
          <router-link to="/admin" class="ml-4 text-sm bg-white text-green-700 px-3 py-1 rounded hover:opacity-90">Admin</router-link>
        </nav>
      </div>
    </header>

    <!-- Breaking News -->
    <div class="bg-yellow-400 text-green-900 font-semibold py-2 overflow-hidden">
      <marquee>
        🔥 Breaking News: {{ breakingNews }}
      </marquee>
    </div>

    <!-- Top Ad -->
    <div v-if="ads.top" class="w-full flex justify-center bg-gray-100 py-3 border-b animate-fade-in">
      <a :href="ads.top.link" target="_blank">
        <img :src="ads.top.image" class="w-full max-w-6xl rounded-md shadow-md object-cover" />
      </a>
    </div>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto p-4 space-y-8 mt-4 animate-slide-up">
      <!-- Top Section: Search and Filters -->
      <section class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div class="w-full md:w-1/3">
            <input 
              type="search" 
              v-model="searchQuery" 
              placeholder="Search news..." 
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div class="flex flex-wrap gap-2 justify-center">
            <button 
              v-for="cat in categories" 
              :key="cat"
              @click="filterCategory(cat)"
              :class="[
                'px-4 py-2 text-sm rounded-full transition-all font-medium',
                activeCategory === cat 
                  ? 'bg-green-700 text-white shadow-md' 
                  : 'bg-gray-100 hover:bg-green-100'
              ]"
            >
              {{ capitalize(cat) }}
            </button>
          </div>
        </div>
      </section>

      <!-- Breaking News Banner -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="md:col-span-2 bg-yellow-400 rounded-xl p-6 shadow-lg">
          <h3 class="text-xl font-bold text-green-900 mb-4">Breaking News</h3>
          <div v-if="news[0]" class="space-y-4">
            <img :src="news[0].image || defaultImage" class="w-full h-64 object-cover rounded-lg shadow-md" />
            <h2 class="text-2xl font-bold text-green-900">{{ news[0].title }}</h2>
            <p class="text-green-800">{{ news[0].description }}</p>
            <div class="flex justify-between items-center">
              <span class="text-green-900">{{ getSourceName(news[0].source) }}</span>
              <a :href="news[0].url" target="_blank" 
                 class="bg-green-700 text-white px-6 py-2 rounded-full font-medium hover:bg-green-600 transition-colors">
                Read Full Story →
              </a>
            </div>
          </div>
        </div>

        <!-- Top Events -->
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h3 class="text-xl font-bold text-yellow-500 mb-4">Featured Events</h3>
          <div v-if="loading" class="text-center py-4">Loading events...</div>
          <div v-else-if="events.length === 0" class="text-center py-4">No upcoming events</div>
          <div v-else class="space-y-4">
            <div v-for="(ev, i) in events.slice(0,3)" :key="i" 
                 class="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                 @click="openEvent(ev)">
              <h4 class="font-semibold text-green-700">{{ ev.name?.text || ev.name }}</h4>
              <p class="text-sm text-gray-600 mt-1">{{ formatDate(ev.start?.local || ev.start) }}</p>
              <div class="text-yellow-600 text-sm font-medium hover:text-yellow-700 mt-2 inline-block">View Details →</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Main News Grid -->
      <section class="space-y-6">
        <h2 class="text-2xl font-bold text-green-700 border-b-4 border-yellow-400 inline-block pb-1">
          {{ capitalize(activeCategory) }} News
        </h2>

        <div v-if="loading" class="text-center text-gray-500 py-12">
          Loading latest news...
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(item, i) in filteredNews.slice(1)" :key="i" 
               class="group bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div class="relative">
              <img :src="item.image || defaultImage" class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div class="absolute top-2 right-2">
                <span class="bg-yellow-400 text-green-900 text-xs font-bold px-2 py-1 rounded-full">
                  {{ item.category || 'News' }}
                </span>
              </div>
            </div>
            <div class="p-4 flex flex-col justify-between min-h-[12rem]">
              <div>
                <h3 class="font-semibold text-lg leading-tight line-clamp-2 mb-2 group-hover:text-green-700">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-gray-600 line-clamp-3">{{ item.description }}</p>
              </div>
              <div class="flex justify-between items-center mt-4 text-sm">
                <div class="flex flex-col">
                  <span class="text-gray-500">{{ getSourceName(item.source) }}</span>
                  <span class="text-xs text-gray-400">{{ formatDate(item.published_at) }}</span>
                </div>
                <a :href="item.url" target="_blank" 
                   class="bg-green-700 text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-green-600 transition-colors">
                  Read →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Events Section -->
      <section class="bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-2xl font-bold text-yellow-500 mb-6">All Upcoming Events</h2>
        <div v-if="loading" class="text-center py-8">Loading events...</div>
        <div v-else-if="events.length === 0" class="text-center py-8">No upcoming events found</div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(ev, i) in events" :key="i" 
               class="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors cursor-pointer" @click="openEvent(ev)">
            <h3 class="font-bold text-xl text-green-700 mb-2">{{ ev.name?.text || ev.name }}</h3>
            <p class="text-gray-600 mb-4 line-clamp-3">{{ ev.description }}</p>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-500">{{ formatDate(ev.start?.local || ev.start) }}</span>
            </div>
              <div class="flex gap-2 mt-5">
                <button @click.stop="openEventComments(ev)" class="bg-green-700 text-white px-4  rounded-full text-sm font-medium hover:bg-green-600 transition-colors">Comments</button>
                <div class="bg-yellow-400 text-green-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-yellow-300 transition-colors">View Event Details →</div>
              </div>
          </div>
        </div>
      </section>

      <!-- Advertisement Grid -->
      <section v-if="hasAds" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a v-if="ads.inline" :href="ads.inline.link" target="_blank" 
           class="block hover:opacity-95 transition-opacity">
          <img :src="ads.inline.image" class="w-full rounded-xl shadow-lg" alt="Advertisement" />
        </a>
        <a v-if="ads.sidebar" :href="ads.sidebar.link" target="_blank"
           class="block hover:opacity-95 transition-opacity">
          <img :src="ads.sidebar.image" class="w-full rounded-xl shadow-lg" alt="Advertisement" />
        </a>
      </section>
    </main>

    <!-- Bottom Ad -->
    <div v-if="ads.bottom" class="w-full flex justify-center bg-gray-100 py-5 border-t mt-10">
      <a :href="ads.bottom.link" target="_blank">
        <img :src="ads.bottom.image" class="w-full max-w-6xl rounded-md shadow-lg object-cover" />
      </a>
    </div>

  <!-- Event Interactions Modal/Panel -->
  <EventInteractions v-if="selectedEvent" :event="selectedEvent" @close="selectedEvent = null" />

    <!-- Footer -->
    <footer class="bg-green-700 text-white text-center py-4 mt-10">
      <p>© {{ new Date().getFullYear() }} NaijaPulse — Premium Digital Media</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import debounce from 'lodash/debounce'
import EventInteractions from '../components/EventInteractions.vue'

const news = ref([])
const events = ref([])
const ads = ref({})
const loading = ref(true)
const searchQuery = ref('')
const defaultImage = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=60'
const categories = ['general', 'politics', 'business', 'sports', 'entertainment']
const activeCategory = ref('general')
const breakingNews = ref('Stay informed with the latest breaking stories across Nigeria...')
const selectedEvent = ref(null)

// Filter news based on search query
const filteredNews = computed(() => {
  if (!searchQuery.value) return news.value
  const query = searchQuery.value.toLowerCase()
  return news.value.filter(item => 
    item.title?.toLowerCase().includes(query) || 
    item.description?.toLowerCase().includes(query)
  )
})

// Check if there are any ads to display
const hasAds = computed(() => {
  return Boolean(ads.value.inline || ads.value.sidebar || ads.value.top || ads.value.bottom)
})

// Debounced search function
const debounceSearch = debounce(() => {
  if (searchQuery.value.length >= 3) {
    fetchNews(true)
  }
}, 500)

onMounted(() => fetchNews())

async function fetchNews() {
  loading.value = true
  try {
    const params = new URLSearchParams({
      category: activeCategory.value
    })
    if (searchQuery.value) {
      params.append('keywords', searchQuery.value)
    }

    const res = await fetch(`http://127.0.0.1:8000?${params.toString()}`)
    if (!res.ok) throw new Error('Network response was not ok')
    
    const data = await res.json()
    
    // Update news data
    news.value = (data.news || []).map(item => ({
      ...item,
      description: item.description || 'No description available',
      image: item.image || defaultImage
    }))

    // Update events data
    events.value = (data.events || []).map(event => ({
      ...event,
      description: event.description || 'No details available',
      start: event.start || event.start_date || new Date().toISOString()
    }))

    // Update ads
    const adList = data.ads || []
    ads.value = {
      top: adList.find(a => a.position === 'top'),
      sidebar: adList.find(a => a.position === 'sidebar'),
      inline: adList.find(a => a.position === 'inline'),
      bottom: adList.find(a => a.position === 'bottom'),
    }

    // Update breaking news with latest news item if available
    if (news.value.length) {
      breakingNews.value = news.value[0].title
    }
  } catch (e) {
    console.error('Error fetching data:', e)
    news.value = []
    events.value = []
  } finally {
    loading.value = false
  }
}

function filterCategory(cat) {
  activeCategory.value = cat
  fetchNews()
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function openEvent(ev) {
  selectedEvent.value = ev
}

function openEventComments(ev) {
  ev.showComments = true
  selectedEvent.value = ev
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-NG', { day: '2-digit', month: 'short', year: 'numeric' })
}

function getSourceName(source) {
  if (!source) return 'Source'
  if (typeof source === 'string') return source
  if (typeof source === 'object') {
    return source.name || source.url || 'Source'
  }
  return 'Source'
}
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
