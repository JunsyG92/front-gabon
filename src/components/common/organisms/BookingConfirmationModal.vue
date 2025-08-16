<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import Button from '../atoms/Button.vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  booking: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['close'])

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

const downloadConfirmation = () => {
  // Simulation du téléchargement
  alert('Téléchargement de la confirmation en cours...')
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
        class="relative w-full max-w-4xl bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 border border-white/30 max-h-[90vh] overflow-y-auto"
        style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);"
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

        <!-- Contenu du modal -->
        <div class="p-6 sm:p-8">
          <!-- Success Header -->
          <div class="text-center mb-8">
            <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Réservation confirmée !</h1>
            <p class="text-lg text-gray-600">
              Votre réservation a été enregistrée avec succès.
            </p>
          </div>

          <!-- Booking Details Card -->
          <div class="bg-white shadow-lg rounded-lg overflow-hidden mb-8">
            <div class="bg-primary-600 px-6 py-4">
              <h2 class="text-xl font-semibold text-white">Détails de votre réservation</h2>
              <p class="text-primary-100">Référence: {{ booking.id }}</p>
            </div>
            
            <div class="px-6 py-6">
              <!-- Participants -->
              <div class="mb-8">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Participants ({{ booking.participants?.length || 0 }})</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div 
                    v-for="(participant, index) in booking.participants" 
                    :key="index"
                    class="bg-gray-50 p-4 rounded-lg"
                  >
                    <div class="flex items-center mb-2">
                      <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                        <span class="text-primary-600 font-semibold text-sm">{{ index + 1 }}</span>
                      </div>
                      <div>
                        <p class="font-semibold text-gray-900">{{ participant.firstName }} {{ participant.lastName }}</p>
                        <p class="text-sm text-gray-600">Passeport: {{ participant.passportNumber }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Services et Options -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div class="space-y-6">
                  <div>
                    <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Hébergement</h3>
                    <p class="text-lg text-gray-900">{{ booking.accommodation || 'Non spécifié' }}</p>
                  </div>
                  
                  <div>
                    <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Transport</h3>
                    <p class="text-lg text-gray-900">{{ booking.transport || 'Non spécifié' }}</p>
                  </div>
                  
                  <div>
                    <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Formule repas</h3>
                    <p class="text-lg text-gray-900">{{ booking.meals || 'Non spécifié' }}</p>
                  </div>
                </div>
                
                <div class="space-y-6">
                  <div>
                    <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Type de guide</h3>
                    <p class="text-lg text-gray-900">{{ booking.guide || 'Non spécifié' }}</p>
                  </div>
                  
                  <div>
                    <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Options supplémentaires</h3>
                    <div class="space-y-1">
                      <p v-if="booking.insurance" class="text-gray-900">✓ Assurance voyage</p>
                      <p v-if="booking.photoEquipment" class="text-gray-900">✓ Équipement photo</p>
                      <p v-if="!booking.insurance && !booking.photoEquipment" class="text-gray-500 italic">Aucune option supplémentaire</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Statut</h3>
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      {{ booking.status || 'Confirmé' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Dates du voyage -->
              <div class="mb-8">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Dates du voyage</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Date de début</h4>
                    <p class="text-lg text-gray-900">
                      {{ booking.startDate ? new Date(booking.startDate).toLocaleDateString('fr-FR', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      }) : 'Non spécifiée' }}
                    </p>
                  </div>
                  
                  <div>
                    <h4 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Date de fin</h4>
                    <p class="text-lg text-gray-900">
                      {{ booking.endDate ? new Date(booking.endDate).toLocaleDateString('fr-FR', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      }) : 'Non spécifiée' }}
                    </p>
                  </div>
                  
                  <div>
                    <h4 class="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Durée</h4>
                    <p class="text-lg text-gray-900">{{ booking.numberOfDays || 0 }} jour{{ (booking.numberOfDays || 0) > 1 ? 's' : '' }}</p>
                  </div>
                </div>
              </div>

              <!-- Récapitulatif financier -->
              <div class="bg-gray-50 p-6 rounded-lg">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Récapitulatif financier</h3>
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Prix total</span>
                    <span class="font-bold text-gray-900 text-xl">{{ booking.totalPrice || booking.price }}€</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Important Information -->
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <div class="flex">
              <div class="flex-shrink-0">
                <svg class="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-blue-800">Informations importantes</h3>
                <div class="mt-2 text-sm text-blue-700">
                  <ul class="list-disc list-inside space-y-1">
                    <li>Veuillez arriver 10 minutes avant votre rendez-vous</li>
                    <li>Apportez une pièce d'identité et votre carte vitale</li>
                    <li>En cas d'empêchement, prévenez au moins 24h à l'avance</li>
                    <li>Un email de confirmation vous a été envoyé</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="md"
              @click="downloadConfirmation"
              class="!text-gray-600"
            >
              <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              Télécharger la confirmation
            </Button>
            
            <Button
              variant="primary"
              size="md"
              @click="handleClose"
            >
              <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Fermer
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>