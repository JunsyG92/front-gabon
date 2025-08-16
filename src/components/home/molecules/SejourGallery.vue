<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useGSAP } from '../../../composables/useGSAP'

const { gsap } = useGSAP()

const props = defineProps({
  sejour: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['open-gallery'])

const currentContentImage = ref(0)

// Images pour la section contenu (même source mais décalée)
const contentImages = computed(() => {
  const images = props.sejour.timeline.map(day => day.image)
  // Décaler les images pour éviter la répétition
  return [...images.slice(2), ...images.slice(0, 2)]
})

// Intervalles pour le changement automatique d'images
let contentInterval = null

const startImageRotation = () => {
  // Rotation des images contenu toutes les 5 secondes (décalé)
  setTimeout(() => {
    contentInterval = setInterval(() => {
      const nextIndex = (currentContentImage.value + 1) % contentImages.value.length
      fadeToNextImage(nextIndex)
    }, 5000)
  }, 2000) // Décalage de 2 secondes
}

const stopImageRotation = () => {
  if (contentInterval) {
    clearInterval(contentInterval)
    contentInterval = null
  }
}

const fadeToNextImage = (nextIndex) => {
  const currentImage = document.querySelector('.content-image.active')
  const nextImage = document.querySelector(`.content-image[data-index="${nextIndex}"]`)
  
  if (currentImage && nextImage) {
    // Fade out current
    gsap.to(currentImage, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        currentImage.classList.remove('active')
        // Fade in next
        nextImage.classList.add('active')
        gsap.fromTo(nextImage, 
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: "power2.inOut" }
        )
      }
    })
  }
  
  currentContentImage.value = nextIndex
}

const openGallery = (index = 0) => {
  emit('open-gallery', index)
}

onMounted(() => {
  startImageRotation()
})

onUnmounted(() => {
  stopImageRotation()
})
</script>

<template>
  <div class="space-y-6">
    <!-- Image principale avec galerie -->
    <div class="relative h-[250px] sm:h-[300px] lg:h-[400px] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl cursor-pointer group" @click="openGallery(0)">
      <img 
        :src="sejour.timeline[0]?.image" 
        :alt="`${sejour.title} - Image principale`"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      
      <!-- Overlay avec effet hover -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-black/40 transition-all duration-300"></div>
      
      <!-- Indicateur de galerie -->
      <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-full text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
        {{ sejour.timeline.length }} photos
      </div>
      
      <!-- Miniatures en bas -->
      <div class="absolute bottom-4 left-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div 
          v-for="(day, index) in sejour.timeline.slice(0, 4)" 
          :key="day.day"
          class="w-12 h-8 rounded overflow-hidden border-2 border-white/50 cursor-pointer hover:border-white transition-colors duration-200"
          @click.stop="openGallery(index)"
        >
          <img 
            :src="day.image" 
            :alt="`Jour ${day.day}`"
            class="w-full h-full object-cover"
          />
        </div>
        <div v-if="sejour.timeline.length > 4" class="w-12 h-8 rounded bg-black/50 backdrop-blur-sm border-2 border-white/50 flex items-center justify-center text-white text-xs font-bold">
          +{{ sejour.timeline.length - 4 }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Animation pour les images */
.content-image {
  transition: opacity 0.8s ease-in-out;
}
</style>