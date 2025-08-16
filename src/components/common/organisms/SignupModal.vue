<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../../stores/auth'

import Button from "../atoms/Button.vue"

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'switch-to-login'])

const router = useRouter()
const authStore = useAuthStore()
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)
const isLoading = ref(false)
const error = ref('')

// Gestion de l'ouverture/fermeture
watch(() => props.show, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
    // Reset des champs
    firstName.value = ''
    lastName.value = ''
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
    acceptTerms.value = false
    error.value = ''
  } else {
    document.body.style.overflow = 'auto'
    emit('close')
  }
})

const handleClose = () => {
  emit('close')
}

const handleOverlayClick = (event) => {
  if (event.target === event.currentTarget) {
    handleClose()
  }
}

const validateForm = () => {
  if (!firstName.value.trim()) {
    error.value = 'Le prénom est requis'
    return false
  }
  if (!lastName.value.trim()) {
    error.value = 'Le nom est requis'
    return false
  }
  if (!email.value.trim()) {
    error.value = 'L\'email est requis'
    return false
  }
  if (password.value.length < 6) {
    error.value = 'Le mot de passe doit contenir au moins 6 caractères'
    return false
  }
  if (password.value !== confirmPassword.value) {
    error.value = 'Les mots de passe ne correspondent pas'
    return false
  }
  if (!acceptTerms.value) {
    error.value = 'Vous devez accepter les conditions d\'utilisation'
    return false
  }
  error.value = ''
  return true
}

const handleSignup = async () => {
  if (!validateForm()) return
  
  isLoading.value = true
  
  // Inscription via le store
  authStore.register({
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value
  })
    .then(result => {
      if (result.success) {
        handleClose()
        // Vérifier s'il y a une réservation en attente
        const hasPendingBooking = localStorage.getItem('pendingBooking') === 'true'
        if (!hasPendingBooking) {
          // Redirection normale vers le dashboard
          setTimeout(() => {
            router.push('/dashboard')
          }, 100)
        }
        // Si il y a une réservation en attente, le composant SejourBookingBlock s'en chargera
      } else {
        error.value = result.error || 'Erreur lors de l\'inscription'
      }
    })
    .finally(() => {
      isLoading.value = false
    })
}

const switchToLogin = () => {
  emit('switch-to-login')
}

// Gestion des touches clavier
const handleKeydown = (event) => {
  if (event.key === 'Escape' && props.show) {
    handleClose()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = 'auto'
})
</script>

<template>
  <Teleport to="body">
    <div 
      v-if="show"
      class="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      @click="handleOverlayClick"
    >
      <div 
        class="relative w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 border border-white/30"
        style="background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);"
      >
        <!-- Bouton fermer en haut à droite -->
        <button
          @click="handleClose"
          class="absolute top-4 right-4 z-20 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Header du modal -->
        <div class="relative z-10 bg-white/90 backdrop-blur-sm border-b border-gray-200 px-6 py-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">Inscription</h2>
              <p class="text-gray-600">Créez votre compte</p>
            </div>
          </div>
        </div>

        <!-- Contenu du modal -->
        <div class="relative z-10 p-6 bg-white/90 backdrop-blur-sm">
          <form @submit.prevent="handleSignup" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label for="signup-firstname" class="block text-sm font-medium text-gray-700 mb-2">
                  Prénom *
                </label>
                <input
                  id="signup-firstname"
                  v-model="firstName"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                  placeholder="Prénom"
                />
              </div>
              <div>
                <label for="signup-lastname" class="block text-sm font-medium text-gray-700 mb-2">
                  Nom *
                </label>
                <input
                  id="signup-lastname"
                  v-model="lastName"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                  placeholder="Nom"
                />
              </div>
            </div>

            <div>
              <label for="signup-email" class="block text-sm font-medium text-gray-700 mb-2">
                Adresse email *
              </label>
              <input
                id="signup-email"
                v-model="email"
                type="email"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label for="signup-password" class="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe *
              </label>
              <input
                id="signup-password"
                v-model="password"
                type="password"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label for="signup-confirm-password" class="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe *
              </label>
              <input
                id="signup-confirm-password"
                v-model="confirmPassword"
                type="password"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                placeholder="••••••••"
              />
            </div>

            <div class="flex items-start">
              <input
                id="accept-terms"
                v-model="acceptTerms"
                type="checkbox"
                class="h-4 w-4 text-forest-600 focus:ring-forest-500 border-gray-300 rounded mt-1"
              />
              <label for="accept-terms" class="ml-2 block text-sm text-gray-900">
                J'accepte les 
                <router-link to="/terms" class="text-forest-600 hover:text-forest-500 font-medium">
                  conditions d'utilisation
                </router-link>
                et la 
                <router-link to="/privacy-policy" class="text-forest-600 hover:text-forest-500 font-medium">
                  politique de confidentialité
                </router-link>
              </label>
            </div>

            <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p class="text-red-600 text-sm">{{ error }}</p>
            </div>

            <Button
              type="submit"
              :disabled="isLoading"
              class="w-full"
            >
              <span v-if="isLoading" class="flex items-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Inscription...
              </span>
              <span v-else>S'inscrire</span>
            </Button>

            <div class="text-center">
              <p class="text-sm text-gray-600">
                Déjà un compte ?
                <button
                  type="button"
                  @click="switchToLogin"
                  class="text-forest-600 hover:text-forest-500 font-medium transition-colors duration-200"
                >
                  Se connecter
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>