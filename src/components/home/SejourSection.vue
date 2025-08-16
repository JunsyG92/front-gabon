<script setup>
import { ref } from 'vue'
import SejourHero from './molecules/SejourHero.vue'
import SejourContent from './molecules/SejourContent.vue'
import SejourTimeline from './molecules/SejourTimeline.vue'
import SejourGalleryModal from './molecules/SejourGalleryModal.vue'

const props = defineProps({
  sejour: {
    type: Object,
    required: true
  },
  sejourIndex: {
    type: Number,
    required: true
  }
})

const showGallery = ref(false)
const currentGalleryIndex = ref(0)

// Fonctions pour gérer le booking panel
const openBookingPanel = () => {
  showBookingPanel.value = true
}

const closeBookingPanel = () => {
  showBookingPanel.value = false
}

// Fonctions pour gérer la galerie
const openGallery = (index = 0) => {
  currentGalleryIndex.value = index
  showGallery.value = true
}

const closeGallery = () => {
  showGallery.value = false
}
</script>
<template>
  <section class="w-full">
    <!-- Titre principal en dehors du bloc blanc -->
    <div class="text-center py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative z-30">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-lg mb-6">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
        </svg>
      </div>
      
      <h2 class="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6 drop-shadow-lg">
        Séjour {{ sejourIndex }}
      </h2>
      <div class="w-16 sm:w-20 lg:w-24 h-0.5 sm:h-1 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full"></div>
    </div>

    <!-- Section Hero avec image et texte -->
    <SejourHero
      :sejour="sejour"
      @open-gallery="openGallery"
    />

    <!-- Section contenu détaillé -->
    <SejourContent 
      :sejour="sejour"
      @open-booking="openBookingPanel"
      @open-gallery="openGallery"
    />

    <!-- Programme jour par jour -->
    <SejourTimeline 
      :sejour="sejour"
    />
     
    <!-- Galerie plein écran -->
    <SejourGalleryModal 
      :show="showGallery"
      :sejour="sejour"
      :initial-index="currentGalleryIndex"
      @close="closeGallery"
    />
  </section>
</template>