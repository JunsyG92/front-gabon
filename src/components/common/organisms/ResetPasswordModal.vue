<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  email: {
    type: String,
    default: ''
  },
  token: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['close', 'switch-to-login'])

const router = useRouter()
const newPassword = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)
const isPasswordReset = ref(false)
const error = ref('')

// Gestion de l'ouverture/fermeture
watch(() => props.show, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
    // Reset des états
    newPassword.value = ''
    confirmPassword.value = ''
    error.value = ''
    isPasswordReset.value = false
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

const validatePasswords = () => {
  if (newPassword.value.length < 6) {
    error.value = 'Le mot de passe doit contenir au moins 6 caractères'
    return false
  }
  if (newPassword.value !== confirmPassword.value) {
    error.value = 'Les mots de passe ne correspondent pas'
    return false
  }
  error.value = ''
  return true
}

const handleResetPassword = async () => {
  if (!validatePasswords()) return
  
  isLoading.value = true
  // Simulation de changement de mot de passe
  setTimeout(() => {
    isLoading.value = false
    isPasswordReset.value = true
  }, 1000)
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
              <h2 class="text-2xl font-bold text-gray-900">Nouveau mot de passe</h2>
              <p class="text-gray-600">Créez votre nouveau mot de passe</p>
            </div>
          </div>
        </div>

        <!-- Contenu du modal -->
        <div class="relative z-10 p-6 bg-white/90 backdrop-blur-sm">
          <div v-if="isPasswordReset" class="text-center py-4">
            <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-forest-100 mb-4">
              <svg class="h-8 w-8 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Mot de passe modifié !</h3>
            <p class="text-gray-600 mb-6">
              Votre mot de passe a été modifié avec succès. Vous pouvez maintenant vous connecter.
            </p>
            <button
              @click="switchToLogin"
              class="w-full bg-gradient-to-r from-[#0052a3] to-[#003d7a] text-white font-semibold py-3 px-6 rounded-xl hover:from-[#003d7a] hover:to-[#002952] transition-all duration-300"
            >
              Se connecter
            </button>
          </div>

          <form v-else @submit.prevent="handleResetPassword" class="space-y-6">
            <div>
              <p class="text-gray-600 mb-4">
                Créez un nouveau mot de passe pour <strong>{{ email }}</strong>
              </p>
              
              <div class="mb-4">
                <label for="new-password" class="block text-sm font-medium text-gray-700 mb-2">
                  Nouveau mot de passe *
                </label>
                <input
                  id="new-password"
                  v-model="newPassword"
                  type="password"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                  placeholder="••••••••"
                />
              </div>

              <div class="mb-4">
                <label for="confirm-password" class="block text-sm font-medium text-gray-700 mb-2">
                  Confirmer le mot de passe *
                </label>
                <input
                  id="confirm-password"
                  v-model="confirmPassword"
                  type="password"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                  placeholder="••••••••"
                />
              </div>

              <div v-if="error" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p class="text-red-600 text-sm">{{ error }}</p>
              </div>
            </div>

            <div class="flex justify-between space-x-4">
              <button
                type="button"
                @click="switchToLogin"
                class="flex-1 px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-all duration-300 bg-white"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="isLoading"
                class="flex-1 bg-gradient-to-r from-[#0052a3] to-[#003d7a] text-white font-semibold py-3 px-6 rounded-xl hover:from-[#003d7a] hover:to-[#002952] disabled:opacity-50 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-2xl"
              >
                <span v-if="isLoading" class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Modification...
                </span>
                <span v-else>Modifier le mot de passe</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>