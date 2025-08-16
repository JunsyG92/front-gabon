<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BookingConfirmationModal from '../components/common/organisms/BookingConfirmationModal.vue'
import UserSettingsModal from '../components/common/organisms/UserSettingsModal.vue'

const router = useRouter()
const user = ref({
  name: 'Jean Dupont',
  email: 'jean@example.com',
  avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
})

const recentBookings = ref([
  { id: 1, service: 'Safari Loango', date: '2024-01-15', status: 'Confirmé', participants: 2 },
  { id: 2, service: 'Forêt Équatoriale', date: '2024-01-20', status: 'En attente', participants: 3 },
  { id: 3, service: 'Côte Atlantique', date: '2024-01-25', status: 'Confirmé', participants: 1 }
])

const expandedBooking = ref(null)
const participantDetails = ref({})

const toggleBookingDetails = (booking) => {
  if (booking.status !== 'En attente') return
  
  if (expandedBooking.value === booking.id) {
    expandedBooking.value = null
  } else {
    expandedBooking.value = booking.id
    // Initialiser les détails des participants si pas encore fait
    if (!participantDetails.value[booking.id]) {
      participantDetails.value[booking.id] = Array.from({ length: booking.participants }, () => ({
        nom: '',
        prenom: '',
        dateNaissance: '',
        numeroPasseport: '',
        pieceJointePasseport: null
      }))
    }
  }
}

const handleFileUpload = (bookingId, participantIndex, event) => {
  const file = event.target.files[0]
  if (file) {
    participantDetails.value[bookingId][participantIndex].pieceJointePasseport = file
  }
}

const validateBooking = (bookingId) => {
  // Vérifier que tous les champs sont remplis
  const participants = participantDetails.value[bookingId]
  const allFieldsFilled = participants.every(p => 
    p.nom && p.prenom && p.dateNaissance && p.numeroPasseport && p.pieceJointePasseport
  )
  
  if (!allFieldsFilled) {
    alert('Veuillez remplir tous les champs pour tous les participants')
    return
  }
  
  // Rediriger vers Stripe (simulation)
  alert('Redirection vers Stripe pour le paiement...')
  // TODO: Intégrer Stripe ici
}

const showBookingModal = ref(false)
const showSettingsModal = ref(false)
const selectedBooking = ref({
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

const openBookingModal = (booking) => {
  // Enrichir les données de la réservation pour le modal
  selectedBooking.value = {
    id: `BK-2024-00${booking.id}`,
    service: booking.service || 'Safari Loango',
    status: booking.status,
    participants: [
      { firstName: 'Jean', lastName: 'Dupont', passportNumber: 'FR123456789' },
      { firstName: 'Marie', lastName: 'Dupont', passportNumber: 'FR987654321' }
    ],
    accommodation: 'Premium',
    transport: 'Transport privé',
    meals: 'Pension complète',
    guide: 'Guide privé',
    insurance: true,
    photoEquipment: false,
    startDate: '2024-03-15',
    endDate: '2024-03-22',
    numberOfDays: 7,
    totalPrice: '1850',
    price: '1850€'
  }
  showBookingModal.value = true
}

const closeBookingModal = () => {
  showBookingModal.value = false
}

const openSettingsModal = () => {
  showSettingsModal.value = true
}

const closeSettingsModal = () => {
  showSettingsModal.value = false
}

const saveUserSettings = (updatedUser) => {
  user.value = { ...user.value, ...updatedUser }
  // Ici on pourrait faire un appel API pour sauvegarder
  console.log('Utilisateur mis à jour:', user.value)
}

const logout = () => {
  router.push('/?modal=login')
}
</script>

<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-sm font-medium text-gray-700">{{ user.name }}</span>
            <button
              @click="openSettingsModal"
              class="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all duration-200"
              title="Paramètres"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </button>
            <button
              @click="logout"
              class="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all duration-200"
              title="Déconnexion"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 0v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <!-- Welcome Section -->
      <div class="px-4 py-6 sm:px-0">
        <div class="bg-white overflow-hidden shadow rounded-lg mb-6">
          <div class="px-4 py-5 sm:p-6">
            <h2 class="text-lg font-medium text-gray-900 mb-2">
              Bienvenue, {{ user.name }} ! 👋
            </h2>
            <p class="text-sm text-gray-600">
              Voici un aperçu de votre activité récente et de vos prochaines réservations.
            </p>
          </div>
        </div>

        <!-- Recent Bookings -->
        <div class="bg-white shadow overflow-hidden sm:rounded-md">
          <div class="px-4 py-5 sm:px-6">
            <h3 class="text-lg leading-6 font-medium text-gray-900">
              Réservations récentes
            </h3>
            <p class="mt-1 max-w-2xl text-sm text-gray-500">
              Vos dernières réservations et leur statut
            </p>
          </div>
          <ul class="divide-y divide-gray-200">
            <li v-for="booking in recentBookings" :key="booking.id">
              <div>
                <div 
                  class="px-4 py-4 sm:px-6 transition-colors duration-200"
                  :class="[
                    booking.status === 'En attente' ? 'cursor-pointer hover:bg-yellow-50' : 'cursor-pointer hover:bg-gray-50'
                  ]"
                  @click="booking.status === 'En attente' ? toggleBookingDetails(booking) : openBookingModal(booking)"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <span class="text-primary-600 font-medium text-sm">
                            {{ booking.service.charAt(0) }}
                          </span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">
                          {{ booking.service }}
                        </div>
                        <div class="text-sm text-gray-500">
                          {{ new Date(booking.date).toLocaleDateString('fr-FR') }} - {{ booking.participants }} participant{{ booking.participants > 1 ? 's' : '' }}
                        </div>
                      </div>
                    </div>
                    <div class="flex items-center">
                      <span
                        :class="{
                          'bg-green-100 text-green-800': booking.status === 'Confirmé',
                          'bg-yellow-100 text-yellow-800': booking.status === 'En attente'
                        }"
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-2"
                      >
                        {{ booking.status }}
                      </span>
                      <svg 
                        v-if="booking.status === 'En attente'"
                        :class="{ 'rotate-180': expandedBooking === booking.id }"
                        class="w-5 h-5 text-gray-400 transition-transform duration-200"
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- Collapse pour les détails des participants -->
                <div 
                  v-if="booking.status === 'En attente' && expandedBooking === booking.id"
                  class="px-4 py-6 sm:px-6 bg-yellow-50 border-t border-yellow-200"
                >
                  <h4 class="text-lg font-semibold text-gray-900 mb-4">
                    Informations complémentaires requises
                  </h4>
                  
                  <div class="space-y-6">
                    <div 
                      v-for="(participant, index) in participantDetails[booking.id]" 
                      :key="index"
                      class="bg-white p-4 rounded-lg border border-gray-200"
                    >
                      <h5 class="font-medium text-gray-900 mb-3">
                        Participant {{ index + 1 }}
                      </h5>
                      
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1">
                            Nom *
                          </label>
                          <input
                            v-model="participant.nom"
                            type="text"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Nom de famille"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1">
                            Prénom *
                          </label>
                          <input
                            v-model="participant.prenom"
                            type="text"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Prénom"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1">
                            Date de naissance *
                          </label>
                          <input
                            v-model="participant.dateNaissance"
                            type="date"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1">
                            Numéro de passeport *
                          </label>
                          <input
                            v-model="participant.numeroPasseport"
                            type="text"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Ex: FR123456789"
                          />
                        </div>
                        
                        <div class="md:col-span-2">
                          <label class="block text-sm font-medium text-gray-700 mb-1">
                            Pièce jointe passeport *
                          </label>
                          <input
                            @change="handleFileUpload(booking.id, index, $event)"
                            type="file"
                            accept="image/*,.pdf"
                            required
                            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                          <p class="text-xs text-gray-500 mt-1">
                            Formats acceptés: JPG, PNG, PDF (max 5MB)
                          </p>
                          <p v-if="participant.pieceJointePasseport" class="text-xs text-green-600 mt-1">
                            ✓ Fichier sélectionné: {{ participant.pieceJointePasseport.name }}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  </div>
                  
                  <div class="mt-6 flex justify-end">
                    <button
                      @click="validateBooking(booking.id)"
                      class="bg-primary-600 text-white px-6 py-2 rounded-md font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
                    >
                      Valider et procéder au paiement
                    </button>
                  </div>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </main>
    
    <!-- Booking Confirmation Modal -->
    <BookingConfirmationModal 
      :show="showBookingModal"
      :booking="selectedBooking"
      @close="closeBookingModal"
    />
    
    <!-- User Settings Modal -->
    <UserSettingsModal 
      :show="showSettingsModal"
      :user="user"
      @close="closeSettingsModal"
      @save="saveUserSettings"
    />
  </div>
</template>