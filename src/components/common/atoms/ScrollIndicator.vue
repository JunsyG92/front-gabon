<script setup>
import { onMounted } from 'vue'

const scrollToNext = () => {
  const nextSection = document.querySelector('section:nth-of-type(2)')
  if (nextSection) {
    nextSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
}

onMounted(() => {
  // Auto-hide on scroll
  const handleScroll = () => {
    const indicator = document.querySelector('.scroll-indicator')
    if (indicator) {
      const scrollY = window.scrollY
      const opacity = Math.max(0, 1 - scrollY / 300)
      indicator.style.opacity = opacity
    }
  }
  
  window.addEventListener('scroll', handleScroll)
  
  return () => {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<template>
  <div 
    class="scroll-indicator fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30 cursor-pointer transition-opacity duration-300"
    @click="scrollToNext"
  >
    <!-- Container avec effet glassmorphism -->
    <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-3 hover:bg-white/20 transition-all duration-300 group">
      <!-- Icône de flèche avec animation pulse -->
      <svg 
        class="w-6 h-6 text-white animate-bounce group-hover:scale-110 transition-transform duration-300" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          stroke-width="2" 
          d="M19 14l-7 7m0 0l-7-7m7 7V3"
        />
      </svg>
    </div>
    
    <!-- Cercles d'animation pulse -->
    <div class="absolute inset-0 rounded-full border-2 border-white/30 animate-ping"></div>
    <div class="absolute inset-0 rounded-full border border-white/20 animate-pulse"></div>
    
    <!-- Texte indicatif (optionnel) -->
    <div class="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
      <span class="text-white/80 text-xs font-medium tracking-wide">Découvrir</span>
    </div>
  </div>
</template>

<style scoped>
/* Animation pulse personnalisée plus lente */
@keyframes slow-pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.05);
  }
}

.scroll-indicator:hover .animate-pulse {
  animation: slow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Animation bounce plus subtile */
@keyframes subtle-bounce {
  0%, 20%, 53%, 80%, 100% {
    transform: translate3d(0, 0, 0);
  }
  40%, 43% {
    transform: translate3d(0, -8px, 0);
  }
  70% {
    transform: translate3d(0, -4px, 0);
  }
  90% {
    transform: translate3d(0, -2px, 0);
  }
}

.animate-bounce {
  animation: subtle-bounce 2s infinite;
}
</style>
