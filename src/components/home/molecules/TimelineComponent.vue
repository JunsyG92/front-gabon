<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  timeline: {
    type: Array,
    required: true
  }
})

const timelineRef = ref(null)

onMounted(() => {
  // Animation d'apparition progressive des éléments
  const items = timelineRef.value?.querySelectorAll('.timeline-item')
  if (items) {
    items.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('animate-fade-in')
      }, index * 200)
    })
  }
})
</script>

<template>
  <div ref="timelineRef" class="relative">
    <!-- Timeline verticale -->
    <div class="relative px-2 sm:px-4">
      <!-- Ligne verticale principale -->
      <div class="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 sm:w-1 bg-gradient-to-b from-green-400 via-green-500 to-green-600 rounded-full shadow-lg"></div>
      
      <!-- Items de timeline -->
      <div class="space-y-8 sm:space-y-12">
        <div 
          v-for="(day, index) in timeline" 
          :key="day.day"
          class="timeline-item opacity-0 relative flex items-start transition-all duration-700"
        >
          <!-- Point de timeline avec animation -->
          <div class="relative z-10 flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-xl border-2 sm:border-4 border-white flex-shrink-0">
            <span class="text-white font-bold text-sm sm:text-lg">{{ day.day }}</span>
            <!-- Effet pulse -->
            <div class="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 bg-green-400 rounded-full animate-ping opacity-20"></div>
          </div>
          
          <!-- Contenu avec design moderne -->
          <div class="ml-4 sm:ml-8 flex-1 relative">
            <!-- Flèche pointant vers le point -->
            <div class="absolute -left-2 sm:-left-4 top-4 sm:top-6 w-0 h-0 border-t-4 sm:border-t-8 border-b-4 sm:border-b-8 border-r-8 sm:border-r-12 border-transparent border-r-white/80"></div>
            
            <div class="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/30 hover:bg-white/90 transition-all duration-300">
              <!-- Header du jour -->
              <div class="flex items-start justify-between mb-4 sm:mb-6">
                <div class="flex-1">
                  <div class="flex flex-col sm:flex-row sm:items-center mb-2 sm:mb-3 gap-2">
                    <span class="text-xs sm:text-sm font-bold text-green-600 bg-green-100 px-2 sm:px-3 py-1 rounded-full w-fit">
                      Jour {{ day.day }}
                    </span>
                    <span class="text-xs sm:text-sm text-gray-500">{{ day.duration }}</span>
                  </div>
                  <h5 class="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2">{{ day.title }}</h5>
                </div>
              </div>
              
              <!-- Description -->
              <p class="text-sm sm:text-base lg:text-lg text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                {{ day.description }}
              </p>
              
              <!-- Activités avec design moderne -->
              <div class="mb-4 sm:mb-6">
                <h6 class="text-xs sm:text-sm font-bold text-gray-800 mb-2 sm:mb-3 uppercase tracking-wide">Activités prévues</h6>
                <div class="grid grid-cols-1 gap-2 sm:gap-3">
                  <div 
                    v-for="activity in day.activities" 
                    :key="activity"
                    class="flex items-center p-2 sm:p-3 bg-green-50 rounded-lg sm:rounded-xl border border-green-100 hover:bg-green-100 transition-colors duration-200"
                  >
                    <div class="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mr-2 sm:mr-3 flex-shrink-0"></div>
                    <span class="text-green-800 font-medium text-xs sm:text-sm">{{ activity }}</span>
                  </div>
                </div>
              </div>
              
              <!-- Informations pratiques -->
              <div class="pt-4 sm:pt-6 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 text-xs sm:text-sm">
                <div class="flex items-center text-gray-600">
                  <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  </svg>
                  <span class="truncate">{{ day.location }}</span>
                </div>
                <div class="text-green-600 font-semibold text-right">
                  {{ day.duration }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  opacity: 1 !important;
  transform: translateX(0) !important;
}

.timeline-item {
  transform: translateX(-20px);
}

@media (min-width: 640px) {
  .timeline-item {
    transform: translateX(-30px);
  }
}

/* Flèche personnalisée */
.border-r-12 {
  border-right-width: 12px;
}
</style>