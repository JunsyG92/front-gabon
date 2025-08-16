<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  sejour: {
    type: Object,
    required: true
  },
  initialIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['close'])

const currentGalleryIndex = ref(0)

// Gestion de l'ouverture/fermeture
watch(() => props.show, (newVal) => {
  if (newVal) {
    currentGalleryIndex.value = props.initialIndex
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = 'auto'
  }
})

const closeGallery = () => {
  emit('close')
}

const nextGalleryImage = () => {
  currentGalleryIndex.value = (currentGalleryIndex.value + 1) % props.sejour.timeline.length
}

const prevGalleryImage = () => {
  currentGalleryIndex.value = currentGalleryIndex.value === 0 ? props.sejour.timeline.length - 1 : currentGalleryIndex.value - 1
}

// Gestion des touches clavier pour la galerie
const handleKeydown = (event) => {
  if (!props.show) return
  if (event.key === 'Escape') closeGallery()
  if (event.key === 'ArrowLeft') prevGalleryImage()
  if (event.key === 'ArrowRight') nextGalleryImage()
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = 'auto'
})
</script>

<template>
  <Teleport to="body">
    <div 
      v-if="show"
      class="fixed inset-0 bg-black/95 backdrop-blur-sm z-[100] flex items-center justify-center"
      @click.self="closeGallery"
    >
      <!-- Bouton fermer -->
      <button
        @click="closeGallery"
        class="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-60"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>

      <!-- Navigation précédente -->
      <button
        @click="prevGalleryImage"
        class="absolute left-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-60"
      >
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>

      <!-- Navigation suivante -->
      <button
        @click="nextGalleryImage"
        class="absolute right-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-60"
      >
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>

      <!-- Image principale -->
      <div class="relative max-w-4xl max-h-[80vh] mx-auto">
        <img 
          :src="sejour.timeline[currentGalleryIndex]?.image" 
          :alt="sejour.timeline[currentGalleryIndex]?.title"
          class="w-full h-full object-contain rounded-2xl shadow-2xl"
        />
        
        <!-- Informations de l'image -->
        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl">
          <h3 class="text-2xl font-bold text-white mb-2">{{ sejour.timeline[currentGalleryIndex]?.title }}</h3>
          <p class="text-white/80">{{ sejour.timeline[currentGalleryIndex]?.description }}</p>
        </div>

        <!-- Compteur -->
        <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
          <span class="text-white font-medium">
            {{ currentGalleryIndex + 1 }} / {{ sejour.timeline.length }}
          </span>
        </div>
      </div>

      <!-- Miniatures en bas -->
      <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 bg-black/30 backdrop-blur-sm p-3 rounded-2xl">
        <button
          v-for="(day, index) in sejour.timeline"
          :key="day.day"
          @click="currentGalleryIndex = index"
          :class="[
            'w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300',
            index === currentGalleryIndex ? 'border-white scale-110' : 'border-white/30 opacity-70 hover:opacity-100'
          ]"
        >
          <img 
            :src="day.image" 
            :alt="day.title"
            class="w-full h-full object-cover"
          />
        </button>
      </div>
    </div>
  </Teleport>
</template>