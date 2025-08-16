<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useGSAP } from '../../../composables/useGSAP'
import TimelineComponent from './TimelineComponent.vue'
import SejourBookingBlock from './SejourBookingBlock.vue'

const { gsap } = useGSAP()

const props = defineProps({
  sejour: {
    type: Object,
    required: true
  }
})

const timelineSectionRef = ref(null)
</script>

<template>
  <div>
    <!-- Section Timeline avec fond blanc -->
    <div ref="timelineSectionRef" class="w-full py-12 sm:py-16 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12">
        <div class="text-center mb-8 sm:mb-12 lg:mb-16">
          <h3 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
            Programme jour par jour
          </h3>
          <p class="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Découvrez le détail de chaque journée de votre aventure
          </p>
        </div>
        
        <TimelineComponent :timeline="sejour.timeline" />
      </div>
    </div>
    
    <!-- Bloc de réservation -->
    <SejourBookingBlock 
      :sejour-data="{
        title: sejour.title,
        price: sejour.price,
        duration: sejour.duration,
        location: sejour.location
      }"
    />
  </div>
</template>