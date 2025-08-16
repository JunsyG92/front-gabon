<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const booking = ref({
  id: 'BK-2024-001',
  service: 'Consultation médicale',
  date: '2024-01-15',
  time: '14:30',
  duration: '30 minutes',
  location: 'Cabinet médical - 123 Rue de la Santé, Paris',
  practitioner: 'Dr. Marie Martin',
  price: '65€',
  status: 'Confirmé'
})

const goToDashboard = () => {
  router.push('/dashboard')
}

const downloadConfirmation = () => {
  // Simulation du téléchargement
  alert('Téléchargement de la confirmation en cours...')
}
</script>

<template>
  <div class="min-h-screen py-12 bg-white">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div>
                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Service</h3>
                <p class="mt-1 text-lg font-semibold text-gray-900">{{ booking.service }}</p>
              </div>
              
              <div>
                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Praticien</h3>
                <p class="mt-1 text-lg text-gray-900">{{ booking.practitioner }}</p>
              </div>
              
              <div>
                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Date et heure</h3>
                <p class="mt-1 text-lg text-gray-900">
                  {{ new Date(booking.date).toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  }) }}
                </p>
                <p class="text-gray-600">{{ booking.time }} ({{ booking.duration }})</p>
              </div>
            </div>
            
            <div class="space-y-4">
              <div>
                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Lieu</h3>
                <p class="mt-1 text-lg text-gray-900">{{ booking.location }}</p>
              </div>
              
              <div>
                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Prix</h3>
                <p class="mt-1 text-2xl font-bold text-primary-600">{{ booking.price }}</p>
              </div>
              
              <div>
                <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">Statut</h3>
                <span class="mt-1 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  {{ booking.status }}
                </span>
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
        <button
          @click="downloadConfirmation"
          class="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          Télécharger la confirmation
        </button>
        
        <button
          @click="goToDashboard"
          class="flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h2a2 2 0 012 2v2H8V5z"></path>
          </svg>
          Aller au tableau de bord
        </button>
      </div>

      <!-- Contact Support -->
      <div class="text-center mt-8">
        <p class="text-sm text-gray-600">
          Besoin d'aide ? 
          <router-link to="/contact" class="font-medium text-primary-600 hover:text-primary-500">
            Contactez notre support
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>