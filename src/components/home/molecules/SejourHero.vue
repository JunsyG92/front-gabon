<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useGSAP } from '../../../composables/useGSAP'

import SejourGallery from './SejourGallery.vue'
import RouteMap from "./RouteMap.vue"
import Button from '../../common/atoms/Button.vue'

const { gsap } = useGSAP()

const props = defineProps({
  sejour: {
    type: Object,
    required: true
  }
})

const currentHeroImage = ref(0)

// Images pour la section hero (utilise les images du timeline)
const heroImages = computed(() => {
  return props.sejour.timeline.map(day => day.image)
})

// Intervalles pour le changement automatique d'images
let heroInterval = null

const startImageRotation = () => {
  // Rotation des images hero toutes les 4 secondes
  heroInterval = setInterval(() => {
    const nextIndex = (currentHeroImage.value + 1) % heroImages.value.length
    fadeToNextImage(nextIndex)
  }, 4000)
}

const stopImageRotation = () => {
  if (heroInterval) {
    clearInterval(heroInterval)
    heroInterval = null
  }
}

const fadeToNextImage = (nextIndex) => {
  const currentImage = document.querySelector('.hero-image.active')
  const nextImage = document.querySelector(`.hero-image[data-index="${nextIndex}"]`)
  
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
  
  currentHeroImage.value = nextIndex
}
  
const emit = defineEmits(['open-gallery'])

const scrollToBooking = () => {
  const bookingSection = document.querySelector('[data-booking-section]')
  if (bookingSection) {
    bookingSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
}

onMounted(() => {
  startImageRotation()
})

onUnmounted(() => {
  stopImageRotation()
})
</script>

<template>
  <div class="w-full mb-12 sm:mb-16 lg:mb-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12">
      <!-- Layout en double colonne -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-8 sm:mb-12">
        <!-- Colonne 1/3 - Galerie d'images -->
        <div class="lg:col-span-1 order-2 lg:order-1">
          <SejourGallery 
            :sejour="sejour"
            @open-gallery="emit('open-gallery', $event)"
          />
        </div>

        <!-- Colonne 2/3 - Bloc titre, description, durée, prix -->
        <div class="lg:col-span-2 space-y-6 order-1 lg:order-2">
          <!-- Titre et description -->
          <div>
            <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
              {{ sejour.title }}
            </h3>
            <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6">
              {{ sejour.description }}
            </p>
          </div>
          
          <!-- Cartes durée et prix -->
          <div class="grid grid-cols-2 gap-3 sm:gap-4">
            <div class="bg-green-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-green-100 text-center">
              <div class="text-xl sm:text-2xl font-bold text-green-600 mb-1">{{ sejour.duration }}</div>
              <div class="text-xs sm:text-sm text-green-700">Durée</div>
            </div>
            <div class="bg-blue-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-100 text-center">
              <div class="text-xl sm:text-2xl font-bold text-blue-600 mb-1">{{ sejour.price }}</div>
              <div class="text-xs sm:text-sm text-blue-700">Prix</div>
            </div>
          </div>
          
          <!-- Bouton de réservation -->
          <div class="pt-4">
            <Button
              @click="scrollToBooking"
              variant="primary"
              size="lg"
              class="w-full"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              Réserver maintenant
            </Button>
          </div>
        </div>
      </div>

      <!-- Carte/Map - Maintenant sur toute la largeur -->
      <div>
        <h4 class="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4 flex items-center justify-center">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-gray-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m0 0L9 7"></path>
          </svg>
          Itinéraire
        </h4>
        <div class="h-[300px] sm:h-[350px] lg:h-[400px]">
          <RouteMap :stops="sejour.stops" />
        </div>
      </div>
    </div>
  </div>
</template>