<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

import Button from "../atoms/Button.vue"

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const name = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')
const isLoading = ref(false)
const isMessageSent = ref(false)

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

const handleSubmit = async () => {
  isLoading.value = true
  // Simulation d'envoi de message
  setTimeout(() => {
    isLoading.value = false
    isMessageSent.value = true
    // Reset form après 3 secondes
    setTimeout(() => {
      name.value = ''
      email.value = ''
      subject.value = ''
      message.value = ''
      isMessageSent.value = false
    }, 3000)
  }, 1000)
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
        class="relative w-full max-w-2xl bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 border border-white/30"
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
              <h2 class="text-2xl font-bold text-gray-900">Contactez-nous</h2>
              <p class="text-gray-600">Nous sommes là pour vous aider</p>
            </div>
          </div>
        </div>

        <!-- Contenu du modal -->
        <div class="relative z-10 p-6 bg-white/90 backdrop-blur-sm">
          <div v-if="isMessageSent" class="text-center py-8">
            <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-forest-100 mb-4">
              <svg class="h-8 w-8 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Message envoyé !</h3>
            <p class="text-gray-600 mb-6">
              Nous vous répondrons dans les plus brefs délais.
            </p>
            <button
              @click="isMessageSent = false"
              class="text-forest-600 hover:text-forest-700 font-medium bg-forest-50 hover:bg-forest-100 px-4 py-2 rounded-lg transition-all duration-300"
            >
              Envoyer un autre message
            </button>
          </div>

          <form v-else @submit.prevent="handleSubmit" class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label for="contact-name" class="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  id="contact-name"
                  v-model="name"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                  placeholder="Jean Dupont"
                />
              </div>
              <div>
                <label for="contact-email" class="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  id="contact-email"
                  v-model="email"
                  type="email"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                  placeholder="jean@example.com"
                />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block text-sm font-medium text-gray-700 mb-2">
                Sujet *
              </label>
              <input
                id="contact-subject"
                v-model="subject"
                type="text"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 bg-white hover:border-gray-400"
                placeholder="Comment pouvons-nous vous aider ?"
              />
            </div>

            <div>
              <label for="contact-message" class="block text-sm font-medium text-gray-700 mb-2">
                Message *
              </label>
              <textarea
                id="contact-message"
                v-model="message"
                rows="4"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:border-forest-500 transition-all duration-300 resize-none bg-white hover:border-gray-400"
                placeholder="Votre message..."
              ></textarea>
            </div>

            <div class="flex justify-end space-x-4">
              <Button
                type="button"
                @click="handleClose"
                variant="secondary"
                class="!text-gray-600" 
              >
                Annuler
              </Button>
              <Button
                type="submit"
                :disabled="isLoading"
                variant="primary"
              >
                <span v-if="isLoading" class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Envoi...
                </span>
                <span v-else>Envoyer le message</span>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>