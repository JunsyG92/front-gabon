<script setup>
import { ref, onMounted } from 'vue'
import { useGSAP } from '../../../composables/useGSAP'
import Button from '../atoms/Button.vue'
import ContactModal from './ContactModal.vue'

const { fadeInElements, revealCards, addHoverEffects } = useGSAP()

const showContactModal = ref(false)

const openContactModal = () => {
  showContactModal.value = true
}

const closeContactModal = () => {
  showContactModal.value = false
}

const teamMembers = ref([
  {
    id: 1,
    name: 'Marie Nkomo',
    role: 'Fondatrice & CEO',
    description: 'Passionnée par la préservation de la culture gabonaise et le développement du tourisme durable.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    specialties: ['Leadership', 'Stratégie', 'Tourisme durable'],
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'marie@gabon-app.com'
    }
  },
  {
    id: 2,
    name: 'Jean-Baptiste Obame',
    role: 'Guide Expert Safari',
    description: 'Guide expérimenté avec plus de 15 ans d\'expérience dans les parcs nationaux du Gabon.',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    specialties: ['Safari', 'Faune sauvage', 'Photographie'],
    social: {
      linkedin: '#',
      instagram: '#',
      email: 'jean@gabon-app.com'
    }
  },
  {
    id: 3,
    name: 'Sophie Mba',
    role: 'Responsable Expériences',
    description: 'Spécialiste des expériences culturelles et des rencontres avec les communautés locales.',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    specialties: ['Culture', 'Communautés', 'Artisanat'],
    social: {
      linkedin: '#',
      facebook: '#',
      email: 'sophie@gabon-app.com'
    }
  },
  {
    id: 4,
    name: 'Paul Ndong',
    role: 'Guide Forêt Équatoriale',
    description: 'Expert en botanique et écosystèmes forestiers, il vous fera découvrir les secrets de la forêt primaire.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    specialties: ['Botanique', 'Écologie', 'Randonnée'],
    social: {
      linkedin: '#',
      instagram: '#',
      email: 'paul@gabon-app.com'
    }
  },
  {
    id: 5,
    name: 'Fatou Bongo',
    role: 'Coordinatrice Logistique',
    description: 'Elle s\'assure que chaque détail de votre voyage soit parfaitement organisé et fluide.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    specialties: ['Organisation', 'Logistique', 'Service client'],
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'fatou@gabon-app.com'
    }
  },
  {
    id: 6,
    name: 'Michel Akendengue',
    role: 'Guide Côte Atlantique',
    description: 'Spécialiste des écosystèmes marins et des plages sauvages de la côte gabonaise.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    specialties: ['Écosystème marin', 'Plages', 'Tortues'],
    social: {
      linkedin: '#',
      instagram: '#',
      email: 'michel@gabon-app.com'
    }
  }
])

onMounted(() => {
  setTimeout(() => {
    fadeInElements('.team-header', 0.2)
    revealCards('.team-card')
    addHoverEffects('.team-card')
  }, 300)
})
</script>

<template>
  <section class="py-16 sm:py-20 lg:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header de la section en dehors du bloc blanc -->
      <div class="team-header text-center mb-12 sm:mb-16 lg:mb-20 relative z-30">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-lg mb-6">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
        </div>
        
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
          Notre équipe passionnée
        </h2>
        <p class="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
          Rencontrez les experts qui rendront votre voyage au Gabon inoubliable. 
          Chacun apporte son expertise unique pour vous offrir une expérience authentique.
        </p>
        
        <!-- Ligne décorative -->
        <div class="mt-8 flex justify-center">
          <div class="w-24 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-md"></div>
        </div>
      </div>

      <!-- Grille des membres de l'équipe dans le bloc blanc -->
      <div class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        <div 
          v-for="member in teamMembers" 
          :key="member.id"
          class="team-card group relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-green-200"
        >
          <!-- Image avec overlay -->
          <div class="relative mb-6">
            <div class="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto">
              <img 
                :src="member.image" 
                :alt="member.name"
                class="w-full h-full object-cover rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300"
              />
              <!-- Overlay gradient au hover -->
              <div class="absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <!-- Badge de rôle -->
            <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200 shadow-sm">
                {{ member.role }}
              </span>
            </div>
          </div>

          <!-- Informations -->
          <div class="text-center mb-6">
            <h3 class="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors duration-300">
              {{ member.name }}
            </h3>
            <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
              {{ member.description }}
            </p>
          </div>

          <!-- Spécialités -->
          <div class="mb-6">
            <h4 class="text-sm font-semibold text-gray-800 mb-3 text-center">Spécialités</h4>
            <div class="flex flex-wrap justify-center gap-2">
              <span 
                v-for="specialty in member.specialties" 
                :key="specialty"
                class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
              >
                {{ specialty }}
              </span>
            </div>
          </div>

          <!-- Réseaux sociaux -->
          <div class="flex justify-center space-x-3">
            <a 
              v-for="(link, platform) in member.social" 
              :key="platform"
              :href="link"
              class="w-10 h-10 bg-gray-100 hover:bg-green-100 rounded-xl flex items-center justify-center text-gray-600 hover:text-green-600 transition-all duration-300 hover:scale-110 shadow-sm hover:shadow-md"
            >
              <!-- LinkedIn -->
              <svg v-if="platform === 'linkedin'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <!-- Twitter -->
              <svg v-else-if="platform === 'twitter'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
              <!-- Instagram -->
              <svg v-else-if="platform === 'instagram'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-2.508 0-4.541-2.033-4.541-4.541s2.033-4.541 4.541-4.541 4.541 2.033 4.541 4.541-2.033 4.541-4.541 4.541zm7.138 0c-2.508 0-4.541-2.033-4.541-4.541s2.033-4.541 4.541-4.541 4.541 2.033 4.541 4.541-2.033 4.541-4.541 4.541z"/>
              </svg>
              <!-- Facebook -->
              <svg v-else-if="platform === 'facebook'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <!-- Email -->
              <svg v-else-if="platform === 'email'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </a>
          </div>

          <!-- Effet de hover décoratif -->
          <div class="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-green-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </div>
      </div>
      </div>
    </div>
  </section>

  <!-- Bloc séparé "Prêt pour l'aventure" -->
  <section class="py-16 sm:py-20 lg:py-24">
    <div class="max-w-7xl mx-auto">
      <div class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12 text-center">
        <h3 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Prêt pour l'aventure ?
        </h3>
        <p class="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed max-w-2xl mx-auto">
          Notre équipe d'experts vous attend pour créer ensemble votre voyage sur mesure au Gabon.
        </p>
        <Button 
          variant="primary" 
          size="lg"
          @click="openContactModal"
          class="inline-flex items-center"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
          </svg>
          Contacter notre équipe
        </Button>
      </div>
    </div>
  </section>
  
  <!-- Contact Modal -->
  <ContactModal 
    :show="showContactModal"
    @close="closeContactModal"
  />
</template>