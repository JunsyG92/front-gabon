<script setup>
const props = defineProps({
  stops: {
    type: Array,
    required: true
  }
})

const openGoogleMaps = () => {
  // Créer une URL Google Maps avec les points d'arrêt
  const locations = props.stops.map(stop => stop.name).join(' to ')
  const googleMapsUrl = `https://www.google.com/maps/dir/${encodeURIComponent(locations)}`
  window.open(googleMapsUrl, '_blank')
}
</script>

<template>
  <div class="h-full w-full">
    <div class="relative bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 h-64 sm:h-80 lg:h-96 overflow-hidden border border-white/30 shadow-xl backdrop-blur-md">
      <!-- Motif de fond décoratif -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-2 left-2 sm:top-4 sm:left-4 w-12 sm:w-16 lg:w-20 h-12 sm:h-16 lg:h-20 bg-green-400 rounded-full blur-xl"></div>
        <div class="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 w-8 sm:w-12 lg:w-16 h-8 sm:h-12 lg:h-16 bg-blue-400 rounded-full blur-lg"></div>
        <div class="absolute top-1/2 left-1/2 w-6 sm:w-8 lg:w-12 h-6 sm:h-8 lg:h-12 bg-yellow-400 rounded-full blur-md"></div>
      </div>
      
      <!-- Ligne de parcours -->
      <div class="relative h-full z-10">
        <!-- Bouton pulse central cliquable -->
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
          <button
            @click="openGoogleMaps"
            class="group relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 sm:focus:ring-4 focus:ring-green-300"
          >
            <!-- Icône Google Maps -->
            <div class="absolute inset-0 flex items-center justify-center">
              <svg class="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            
            <!-- Effet pulse -->
            <div class="absolute inset-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-400 rounded-full animate-ping opacity-30"></div>
            <div class="absolute -inset-1 sm:-inset-2 w-14 h-14 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-green-200 rounded-full animate-pulse opacity-20"></div>
            
            <!-- Tooltip -->
            <div class="absolute -top-8 sm:-top-10 lg:-top-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div class="bg-black/80 text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm whitespace-nowrap">
                Voir sur Google Maps
                <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-black/80 rotate-45"></div>
              </div>
            </div>
          </button>
        </div>
        
        <svg class="absolute inset-0 w-full h-full" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">
          <!-- Chemin principal avec dégradé -->
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#059669;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#047857;stop-opacity:1" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <path
            d="M50 50 Q150 80 250 70 Q200 120 180 180 Q120 220 80 250"
            stroke="url(#routeGradient)"
            stroke-width="4"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            filter="url(#glow)"
            class="drop-shadow-lg"
          />
          
          <!-- Ligne pointillée d'animation -->
          <path
            d="M50 50 Q150 80 250 70 Q200 120 180 180 Q120 220 80 250"
            stroke="white"
            stroke-width="2"
            fill="none"
            stroke-dasharray="10,5"
            stroke-linecap="round"
            class="animate-pulse opacity-60"
          />
        </svg>
        
        <!-- Points d'arrêt avec positions dynamiques -->
        <div 
          v-for="(stop, index) in stops" 
          :key="stop.name"
          :class="[
            'absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20',
            index === 0 ? 'top-12 left-12 sm:top-16 sm:left-16' : '',
            index === 1 ? 'top-16 right-12 sm:top-20 sm:right-16' : '',
            index === 2 ? 'top-28 right-16 sm:top-32 sm:right-20' : '',
            index === 3 ? 'bottom-20 left-32 sm:bottom-24 sm:left-40' : '',
            index === 4 ? 'bottom-12 left-16 sm:bottom-16 sm:left-20' : ''
          ]"
        >
          <!-- Point principal avec effet 3D -->
          <div class="relative">
            <div class="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-xl border border-white sm:border-2 group-hover:scale-125 transition-all duration-300 relative z-10">
              <!-- Numéro du stop -->
              <div class="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 bg-white text-green-600 rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                {{ index + 1 }}
              </div>
            </div>
            
            <!-- Effet de pulsation -->
            <div class="absolute inset-0 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-green-400 rounded-full animate-ping opacity-30"></div>
            <div class="absolute -inset-1 sm:-inset-2 w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-green-200 rounded-full animate-pulse opacity-20"></div>
          </div>
          
          <!-- Tooltip moderne -->
          <div class="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
            <div class="bg-white/95 backdrop-blur-sm px-2 sm:px-3 lg:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-2xl border border-white/50 whitespace-nowrap">
              <!-- Flèche du tooltip -->
              <div class="absolute -bottom-0.5 sm:-bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/95 rotate-45"></div>
              
              <div class="text-xs sm:text-sm font-bold text-gray-900 mb-1">{{ stop.name }}</div>
              <div class="text-xs text-gray-600 flex items-center">
                <div class="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mr-1 sm:mr-2 flex-shrink-0" :class="{
                  'bg-green-500': stop.type === 'Départ' || stop.type === 'Arrivée',
                  'bg-blue-500': stop.type === 'Étape',
                  'bg-orange-500': stop.type === 'Safari' || stop.type === 'Observation',
                  'bg-purple-500': stop.type === 'Culture',
                  'bg-teal-500': stop.type === 'Forêt' || stop.type === 'Cascade'
                }"></div>
                {{ stop.type }}
              </div>
            </div>
          </div>
        </div>
        
        <!-- Éléments décoratifs -->
        <div class="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 text-green-600/30">
          <svg class="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path>
          </svg>
        </div>
        
        <div class="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 lg:bottom-6 lg:left-6 text-green-600/30">
          <svg class="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>
      
      <!-- Informations du voyage -->
      <div class="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 lg:bottom-4 lg:right-4 bg-white/80 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-3 lg:p-4 shadow-lg border border-white/50">
        <div class="text-xs text-gray-600 mb-0.5 sm:mb-1">Distance totale</div>
        <div class="text-sm sm:text-base lg:text-lg font-bold text-gray-900">~{{ stops.length * 50 }}km</div>
        <div class="text-xs text-green-600 font-medium">{{ stops.length }} étapes</div>
      </div>
    </div>
  </div>
</template>