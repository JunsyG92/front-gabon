<script setup>
import { onMounted, ref } from 'vue'
import { useGSAP } from '../../composables/useGSAP'
import ModernCarousel from '../common/molecules/ModernCarousel.vue'
import Button from '../common/atoms/Button.vue'
import ScrollIndicator from '../common/atoms/ScrollIndicator.vue'
import ContactModal from '../common/organisms/ContactModal.vue'

const { fadeInElements, parallaxEffect, addHoverEffects } = useGSAP()

const showContactModal = ref(false)

const openContactModal = () => {
  showContactModal.value = true
}

const closeContactModal = () => {
  showContactModal.value = false
}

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
  setTimeout(() => {
    fadeInElements('.hero-content', 0.2)
    fadeInElements('.hero-buttons', 0.6)
    parallaxEffect('.hero-bg', 0.3)
    addHoverEffects('.hero-button')
  }, 100)
})
</script>

<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Video Background -->
    <video 
      class="fixed inset-0 w-full h-full object-cover z-0"
      autoplay 
      muted 
      loop 
      playsinline
    >
      <source src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4" type="video/mp4">
      <source src="https://videos.pexels.com/video-files/2499611/2499611-uhd_2560_1440_30fps.mp4" type="video/mp4">
      <!-- Fallback pour les navigateurs qui ne supportent pas la vidéo -->
      <div class="absolute inset-0 bg-gradient-to-br from-forest-100/30 via-transparent to-savane-100/30"></div>
    </video>
    
    <!-- Overlay sombre pour améliorer la lisibilité -->
    <div class="fixed inset-0 bg-black/30"></div>
    
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center z-20">
      <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-end">
          <!-- Colonne gauche - Contenu textuel -->
          <div class="hero-content order-2 lg:order-1">
            <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6 leading-tight drop-shadow-lg">
              Découvrez la beauté du
              <span class="bg-gradient-to-r from-forest-300 to-savane-300 bg-clip-text text-transparent block">
                Gabon
              </span>
            </h1>
            <p class="text-base sm:text-lg lg:text-xl text-white/90 mb-4 sm:mb-6 lg:mb-8 leading-relaxed drop-shadow-md max-w-2xl">
              Une plateforme moderne inspirée des paysages gabonais, alliant technologie et esthétique naturelle.
            </p>
            <div class="hero-buttons flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button @click="scrollToBooking" class="hero-button">
                <Button variant="primary" size="lg" class="w-full sm:w-auto">
                  Réservez votre séjour
                </Button>
              </button>
              <button @click="openContactModal" class="hero-button">
                <Button variant="secondary" size="lg" class="w-full sm:w-auto">
                  Contact
                </Button>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div class="py-16" />
    
    <!-- Indicateur de scroll -->
    <ScrollIndicator />
    
    <!-- Contact Modal -->
    <ContactModal 
      :show="showContactModal"
      @close="closeContactModal"
    />
  </div>
</template>
<style scoped>
    .arc-rounded {
        border-radius: 0 0 50% 50%;
    }
    .arc-inverted {
        border-radius: 50% 50% 0 0;
    }
    .clip-ellipse {
        clip-path: ellipse(100% 100% at 50% 0%);
    }
    .clip-ellipse-inverted {
        clip-path: ellipse(100% 100% at 50% 100%);
    }
    @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
    }
    .animate-shimmer {
        animation: shimmer 2s ease-in-out infinite;
    }
</style>