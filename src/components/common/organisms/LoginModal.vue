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

const emit = defineEmits(['close', 'switch-to-forgot', 'switch-to-signup'])

const router = useRouter()
const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const isLoading = ref(false)

// Gestion de l'ouverture/fermeture
watch(() => props.show, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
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

const handleLogin = async () => {
  isLoading.value = true
  
  // Connexion via le store
  authStore.login({ email: email.value, password: password.value })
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
        console.error('Erreur de connexion:', result.error)
        // Ici on pourrait afficher l'erreur à l'utilisateur
      }
    })
    .finally(() => {
      isLoading.value = false
    })
}

const switchToForgotPassword = () => {
  emit('switch-to-forgot')
}

const switchToSignup = () => {
  emit('switch-to-signup')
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
              <h2 class="text-2xl font-bold text-gray-900">Connexion</h2>
              <p class="text-gray-600">Accédez à votre compte</p>
            </div>
          </div>
        </div>

        <!-- Contenu du modal -->
        <div class="relative z-10 p-6 bg-white/90 backdrop-blur-sm">
          <form @submit.prevent="handleLogin" class="space-y-6">
            <div>
              <label for="login-email" class="block text-sm font-medium text-gray-700 mb-2">
                Adresse email *
              </label>
              <input
                id="login-email"
                v-model="email"
                type="email"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label for="login-password" class="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe *
              </label>
              <input
                id="login-password"
                v-model="password"
                type="password"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                placeholder="••••••••"
              />
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <input
                  id="remember-me"
                  v-model="rememberMe"
                  type="checkbox"
                  class="h-4 w-4 text-forest-600 focus:ring-forest-500 border-gray-300 rounded"
                />
                <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                  Se souvenir de moi
                </label>
              </div>

              <button
                type="button"
                @click="switchToForgotPassword"
                class="text-sm font-medium text-forest-600 hover:text-forest-500 transition-colors duration-200"
              >
                Mot de passe oublié ?
              </button>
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
                Connexion...
              </span>
              <span v-else>Se connecter</span>
            </Button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-sm text-gray-600">
              Pas encore de compte ?
              <button
                type="button"
                @click="switchToSignup"
                class="text-forest-600 hover:text-forest-500 font-medium transition-colors duration-200"
              >
                S'inscrire
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>