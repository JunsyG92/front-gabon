<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useGSAP } from '../../../composables/useGSAP'

const { gsap } = useGSAP()

const props = defineProps({
  slides: {
    type: Array,
    default: () => []
  },
  compact: {
    type: Boolean,
    default: false
  },
  autoSync: {
    type: Boolean,
    default: false
  }
})

const currentSlide = ref(0)
const isAnimating = ref(false)
const isFullscreen = ref(false)
const fullscreenIndex = ref(0)
const carouselRef = ref(null)
const carouselContainer = ref(null)

const defaultSlides = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/33535/monkey-japanese-macaque-baby-japanese-macaque.jpg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Primates du Gabon',
    subtitle: 'Découvrez la faune exceptionnelle',
    number: '01'
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/1598073/pexels-photo-1598073.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Déserts Africains',
    subtitle: 'Aventures dans les dunes',
    number: '02'
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Montagnes Majestueuses',
    subtitle: 'Sommets enneigés à explorer',
    number: '03'
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Aventuriers Modernes',
    subtitle: 'Explorez l\'inconnu',
    number: '04'
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Safari Africain',
    subtitle: 'Rencontrez la faune sauvage',
    number: '05'
  },
  {
    id: 6,
    image: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Forêt Tropicale',
    subtitle: 'Immersion dans la nature',
    number: '06'
  },
  {
    id: 7,
    image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Plages Paradisiaques',
    subtitle: 'Détente au bord de l\'océan',
    number: '07'
  },
  {
    id: 8,
    image: 'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=1',
    title: 'Cascades Mystiques',
    subtitle: 'Découvrez des merveilles cachées',
    number: '08'
  }
]

const slides = ref(props.slides.length > 0 ? props.slides : defaultSlides)

const nextSlide = () => {
  if (isAnimating.value) return
  isAnimating.value = true
  
  const nextIndex = (currentSlide.value + 1) % slides.value.length
  currentSlide.value = nextIndex
  updateCarouselPosition()
  
  setTimeout(() => {
    isAnimating.value = false
  }, 300)
}

const prevSlide = () => {
  if (isAnimating.value) return
  isAnimating.value = true
  
  const prevIndex = currentSlide.value === 0 ? slides.value.length - 1 : currentSlide.value - 1
  currentSlide.value = prevIndex
  updateCarouselPosition()
  
  setTimeout(() => {
    isAnimating.value = false
  }, 300)
}

// Fonction pour faire glisser le carousel vers l'image active
const updateCarouselPosition = () => {
  if (!carouselRef.value) return
  
  // Calculer la largeur d'une carte + espacement
  const cardWidth = props.compact ? 160 : 256 // w-40 = 160px, w-64 = 256px en version normale
  const spacing = props.compact ? 8 : 16 // space-x-2 = 8px, space-x-4 = 16px
  const slideWidth = cardWidth + spacing
  
  // Calculer le décalage pour centrer l'image active
  const containerWidth = carouselContainer.value?.offsetWidth || 0
  const centerOffset = containerWidth / 2 - cardWidth / 2
  const translateX = centerOffset - (currentSlide.value * slideWidth)
  
  // Appliquer la transformation avec GSAP pour une animation fluide
  gsap.to(carouselRef.value, {
    x: translateX,
    duration: 0.5,
    ease: "power2.out"
  })
}

const openFullscreen = (index) => {
  fullscreenIndex.value = index
  isFullscreen.value = true
  document.body.style.overflow = 'hidden'
  
  // Animation d'ouverture smooth avec GSAP
  const fullscreenEl = document.querySelector('.fullscreen-modal')
  if (fullscreenEl) {
    gsap.set(fullscreenEl, { opacity: 0, scale: 0.8 })
    gsap.to(fullscreenEl, { 
      opacity: 1, 
      scale: 1,
      duration: 0.4, 
      ease: "back.out(1.7)"
    })
  }
}

const closeFullscreen = () => {
  // Animation de fermeture smooth avec GSAP
  const fullscreenEl = document.querySelector('.fullscreen-modal')
  if (fullscreenEl) {
    gsap.to(fullscreenEl, { 
      opacity: 0, 
      scale: 0.8, 
      duration: 0.3, 
      ease: "power2.in",
      onComplete: () => {
        isFullscreen.value = false
        document.body.style.overflow = 'auto'
      }
    })
  } else {
    isFullscreen.value = false
    document.body.style.overflow = 'auto'
  }
}

const nextFullscreen = () => {
  const nextIndex = (fullscreenIndex.value + 1) % slides.value.length
  
  // Animation de transition smooth
  const imageEl = document.querySelector('.fullscreen-image')
  if (imageEl) {
    gsap.to(imageEl, {
      x: -50,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        fullscreenIndex.value = nextIndex
        gsap.fromTo(imageEl, 
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.2, ease: "power2.out" }
        )
      }
    })
  } else {
    fullscreenIndex.value = nextIndex
  }
}

const prevFullscreen = () => {
  const prevIndex = fullscreenIndex.value === 0 ? slides.value.length - 1 : fullscreenIndex.value - 1
  
  // Animation de transition smooth
  const imageEl = document.querySelector('.fullscreen-image')
  if (imageEl) {
    gsap.to(imageEl, {
      x: 50,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        fullscreenIndex.value = prevIndex
        gsap.fromTo(imageEl, 
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.2, ease: "power2.out" }
        )
      }
    })
  } else {
    fullscreenIndex.value = prevIndex
  }
}

// Gestion des touches clavier en mode plein écran
const handleKeydown = (event) => {
  if (!isFullscreen.value) return
  
  switch (event.key) {
    case 'Escape':
      closeFullscreen()
      break
    case 'ArrowLeft':
      prevFullscreen()
      break
    case 'ArrowRight':
      nextFullscreen()
      break
  }
}

let autoplayInterval = null

const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 4000)
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

onMounted(() => {
  startAutoplay()
  document.addEventListener('keydown', handleKeydown)
  
  // Initialiser la position du carousel
  setTimeout(() => {
    updateCarouselPosition()
  }, 100)
})

onUnmounted(() => {
  stopAutoplay()
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = 'auto'
})
</script>

<template>
  <div :class="[
    'relative w-full mx-auto',
    compact ? 'max-w-sm sm:max-w-md lg:max-w-4xl' : 'max-w-md sm:max-w-lg lg:max-w-6xl'
  ]" 
       @mouseenter="stopAutoplay" 
       @mouseleave="startAutoplay">
    
    <!-- Container principal sans fond, collé aux bords -->
    <div class="relative">
      <!-- Container avec overflow hidden pour le carousel - collé aux bords -->
      <div 
        ref="carouselContainer"
        class="overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8"
      >
        <div class="px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6 lg:mb-8">
          <!-- Cartes horizontales -->
          <div 
            ref="carouselRef"
            class="flex items-center space-x-1 sm:space-x-2 lg:space-x-4 transition-transform duration-500 ease-out"
          >
            <div
              v-for="(slide, index) in slides"
              :key="slide.id"
              :class="[
                'carousel-card relative rounded-3xl overflow-hidden cursor-pointer transition-opacity duration-300 ease-out flex-shrink-0',
                compact ? {
                  'w-20 h-28 sm:w-24 sm:h-32 md:w-32 md:h-40 lg:w-40 lg:h-52 xl:w-48 xl:h-64 shadow-2xl': index === currentSlide,
                  'w-20 h-28 sm:w-24 sm:h-32 md:w-32 md:h-40 lg:w-40 lg:h-52 xl:w-48 xl:h-64 opacity-60 shadow-xl': index !== currentSlide
                } : {
                  'w-32 h-48 sm:w-40 sm:h-56 md:w-48 md:h-64 lg:w-56 lg:h-80 xl:w-64 xl:h-96 shadow-2xl': index === currentSlide,
                  'w-32 h-48 sm:w-40 sm:h-56 md:w-48 md:h-64 lg:w-56 lg:h-80 xl:w-64 xl:h-96 opacity-60 shadow-xl': index !== currentSlide
                }
              ]"
              @click="openFullscreen(index)"
            >
              <!-- Image avec ratio préservé -->
              <div class="relative w-full h-full">
                <img 
                  :src="slide.image" 
                  :alt="slide.title"
                  class="w-full h-full object-cover"
                />
                
                <!-- Overlay gradient pour la lisibilité -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <!-- Numérotation en bas à droite -->
                <div class="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 lg:bottom-3 lg:right-3 xl:bottom-4 xl:right-4 w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 bg-white/20 backdrop-blur-sm rounded-md sm:rounded-lg flex items-center justify-center border border-white/30">
                  <span class="text-white font-bold text-xs lg:text-sm">{{ slide.number }}</span>
                </div>
                
                <!-- Effet de survol léger -->
                <div class="absolute inset-0 bg-white/5 opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-if="!compact" class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-4 mx-4 sm:mx-6 lg:mx-8">
      <!-- Navigation en bas avec fond glassmorphism -->
      <div class="flex items-center justify-between">
        <!-- Flèches de navigation -->
        <div class="flex items-center space-x-2 sm:space-x-4">
          <!-- Flèche précédente -->
          <button
            @click="prevSlide"
            :disabled="isAnimating"
            class="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg class="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          
          <!-- Flèche suivante -->
          <button
            @click="nextSlide"
            :disabled="isAnimating"
            class="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full  flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg class="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
        
        <!-- Ligne de progression -->
        <div class="flex-1 mx-4 sm:mx-6 lg:mx-8">
          <div class="h-0.5 bg-white/20 rounded-full overflow-hidden">
            <div 
              class="h-full bg-white transition-all duration-500 ease-out rounded-full"
              :style="{ width: `${((currentSlide + 1) / slides.length) * 100}%` }"
            ></div>
          </div>
        </div>
        
        <!-- Compteur de slides -->
        <div class="text-white font-bold text-2xl">
          <span class="text-lg sm:text-xl lg:text-2xl">{{ String(currentSlide + 1).padStart(2, '0') }}</span>
          </div>
        </div>
      </div>
    
    <div v-if="compact" class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-3 mx-4 sm:mx-6 lg:mx-8 mt-3 sm:mt-4">
      <!-- Navigation compacte -->
      <div class="flex items-center justify-center space-x-2 sm:space-x-4">
        <button
          @click="prevSlide"
          :disabled="isAnimating"
          class="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50"
        >
          <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        
        <div class="flex space-x-1 sm:space-x-2">
          <button
            v-for="(slide, index) in slides"
            :key="slide.id"
            @click="currentSlide = index; updateCarouselPosition()"
            :class="[
              'w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300',
              index === currentSlide ? 'bg-white' : 'bg-white/40'
            ]"
          ></button>
        </div>
        
        <button
          @click="nextSlide"
          :disabled="isAnimating"
          class="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50"
        >
          <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mode plein écran avec animations smooth -->
    <div 
      v-if="isFullscreen"
      class="fullscreen-modal fixed inset-0 bg-black/95 backdrop-blur-sm z-[100] flex items-center justify-center"
      @click.self="closeFullscreen"
    >
      <!-- Bouton fermer -->
      <button
        @click="closeFullscreen"
        class="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-60"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>

      <!-- Navigation précédente -->
      <button
        @click="prevFullscreen"
        class="absolute left-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-60"
      >
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>

      <!-- Navigation suivante -->
      <button
        @click="nextFullscreen"
        class="absolute right-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-60"
      >
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>

      <!-- Image principale avec ratio préservé -->
      <div class="relative max-w-4xl max-h-[80vh] mx-auto">
        <img 
          :src="slides[fullscreenIndex].image" 
          :alt="slides[fullscreenIndex].title"
          class="fullscreen-image w-full h-full object-contain rounded-2xl shadow-2xl"
        />
        
        <!-- Informations de l'image -->
        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl">
          <h3 class="text-2xl font-bold text-white mb-2">{{ slides[fullscreenIndex].title }}</h3>
          <p class="text-white/80">{{ slides[fullscreenIndex].subtitle }}</p>
        </div>

        <!-- Compteur -->
        <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
          <span class="text-white font-medium">
            {{ fullscreenIndex + 1 }} / {{ slides.length }}
          </span>
        </div>
      </div>

      <!-- Miniatures en bas -->
      <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 bg-black/30 backdrop-blur-sm p-3 rounded-2xl">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          @click="fullscreenIndex = index"
          :class="[
            'w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300',
            index === fullscreenIndex ? 'border-white scale-110' : 'border-white/30 opacity-70 hover:opacity-100'
          ]"
        >
          <img 
            :src="slide.image" 
            :alt="slide.title"
            class="w-full h-full object-cover"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.h-84 {
  height: 21rem;
}

/* Curseurs pour le drag */
.cursor-grab {
  cursor: grab;
}

.cursor-grabbing {
  cursor: grabbing;
}

/* Empêcher la sélection pendant le drag */
.select-none {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
</style>