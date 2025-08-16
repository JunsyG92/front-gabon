<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBookingStore } from '../../../stores/booking'
import { useAuthStore } from '../../../stores/auth'
import Button from '../../common/atoms/Button.vue'
import ParticipantSelector from '../atoms/ParticipantSelector.vue'
import OptionSelector from './OptionSelector.vue'
import CheckboxOptions from './CheckboxOptions.vue'
import DateSelector from './DateSelector.vue'
import BookingSummary from './BookingSummary.vue'

const router = useRouter()
const bookingStore = useBookingStore()
const authStore = useAuthStore()
const route = useRoute()

const props = defineProps({
  sejourData: {
    type: Object,
    default: () => ({
      title: 'Séjour découverte',
      price: '750€',
      duration: '7 jours',
      location: 'Gabon'
    })
  }
})

// État du formulaire
const participants = ref(2)
const selectedAccommodation = ref('standard')
const selectedTransport = ref('included')
const selectedMeals = ref('half-board')
const selectedGuide = ref('group')
const insurance = ref(false)
const photoEquipment = ref(false)
const startDate = ref('')
const endDate = ref('')

// Fonction pour synchroniser les données avec le store
const syncWithStore = () => {
  // Mettre à jour les données UI dans le store
  bookingStore.updateBookingForm('participants', participants.value)
  bookingStore.updateBookingForm('accommodation', selectedAccommodation.value)
  bookingStore.updateBookingForm('transport', selectedTransport.value)
  bookingStore.updateBookingForm('meals', selectedMeals.value)
  bookingStore.updateBookingForm('guide', selectedGuide.value)
  bookingStore.updateBookingForm('insurance', insurance.value)
  bookingStore.updateBookingForm('photoEquipment', photoEquipment.value)
  bookingStore.updateBookingForm('startDate', startDate.value)
  bookingStore.updateBookingForm('endDate', endDate.value)
  
  // Synchroniser avec la payload
  bookingStore.syncFormDataToPayload()
}

// Watchers pour synchronisation automatique
watch(participants, syncWithStore)
watch(selectedAccommodation, syncWithStore)
watch(selectedTransport, syncWithStore)
watch(selectedMeals, syncWithStore)
watch(selectedGuide, syncWithStore)
watch(insurance, syncWithStore)
watch(photoEquipment, syncWithStore)
watch(startDate, syncWithStore)
watch(endDate, syncWithStore)

// Configuration des sections d'options
const optionSections = [
  {
    id: 'accommodation',
    title: 'Hébergement',
    selectedValue: selectedAccommodation,
    type: 'radio',
    options: [
      { id: 'standard', name: 'Standard', price: 0, description: 'Hébergement confortable', icon: '🏨' },
      { id: 'premium', name: 'Premium', price: 150, description: 'Hébergement de qualité supérieure', icon: '🏩' },
      { id: 'luxury', name: 'Luxe', price: 350, description: 'Hébergement haut de gamme', icon: '🏰' }
    ]
  },
  {
    id: 'transport',
    title: 'Transport',
    selectedValue: selectedTransport,
    type: 'radio',
    options: [
      { id: 'included', name: 'Transport inclus', price: 0, description: 'Transport en groupe', icon: '🚌' },
      { id: 'private', name: 'Transport privé', price: 200, description: 'Véhicule privé avec chauffeur', icon: '🚗' },
      { id: 'helicopter', name: 'Hélicoptère', price: 800, description: 'Transport en hélicoptère', icon: '🚁' }
    ]
  },
  {
    id: 'meals',
    title: 'Formule repas',
    selectedValue: selectedMeals,
    type: 'radio',
    options: [
      { id: 'none', name: 'Sans repas', price: 0, description: 'Repas non inclus', icon: '🍽️' },
      { id: 'breakfast', name: 'Petit-déjeuner', price: 25, description: 'Petit-déjeuner inclus', icon: '🥐' },
      { id: 'half-board', name: 'Demi-pension', price: 65, description: 'Petit-déjeuner et dîner', icon: '🍳' },
      { id: 'full-board', name: 'Pension complète', price: 95, description: 'Tous les repas inclus', icon: '🍽️' }
    ]
  },
  {
    id: 'guide',
    title: 'Type de guide',
    selectedValue: selectedGuide,
    type: 'radio',
    options: [
      { id: 'group', name: 'Guide groupe', price: 0, description: 'Guide partagé', icon: '👥' },
      { id: 'private', name: 'Guide privé', price: 120, description: 'Guide personnel', icon: '👤' },
      { id: 'expert', name: 'Guide expert', price: 250, description: 'Guide spécialisé', icon: '🎓' }
    ]
  }
]

// Options supplémentaires (checkboxes)
const checkboxOptions = [
  { 
    id: 'insurance', 
    name: 'Assurance voyage', 
    price: 45, 
    description: 'Couverture complète pendant le voyage', 
    icon: '🛡️',
    selectedValue: insurance,
    perPerson: true
  },
  { 
    id: 'photoEquipment', 
    name: 'Équipement photo', 
    price: 85, 
    description: 'Appareil photo professionnel et accessoires', 
    icon: '📸',
    selectedValue: photoEquipment,
    perPerson: false
  }
]

// Calcul du prix total
const basePrice = computed(() => {
  return parseInt(props.sejourData.price.replace('€', '')) || 750
})

const totalPrice = computed(() => {
  let total = basePrice.value * participants.value
  
  // Multiplier par le nombre de jours si disponible
  const days = numberOfDays.value > 0 ? numberOfDays.value : 1

  // Calculer les prix des options radio
  optionSections.forEach(section => {
    const selectedOption = section.options.find(opt => opt.id === section.selectedValue.value)
    if (selectedOption && selectedOption.price > 0) {
      if (section.id === 'accommodation' || section.id === 'meals') {
        total += selectedOption.price * participants.value
      } else {
        total += selectedOption.price
      }
    }
  })

  // Calculer les prix des options checkbox
  checkboxOptions.forEach(option => {
    if (option.selectedValue.value) {
      if (option.perPerson) {
        total += option.price * participants.value
      } else {
        total += option.price
      }
    }
  })

  // Multiplier le total final par le nombre de jours
  return total * days
})

const numberOfDays = computed(() => {
  if (!startDate.value || !endDate.value) return 0
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)
  const diffTime = Math.abs(end - start)
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
})

// Handlers pour les événements des composants enfants
const updateParticipants = (value) => {
  participants.value = value
}

const updateOption = (sectionId, value) => {
  const section = optionSections.find(s => s.id === sectionId)
  if (section) {
    section.selectedValue.value = value
  }
}

const updateCheckboxOption = ({ optionId, value }) => {
  const option = checkboxOptions.find(opt => opt.id === optionId)
  if (option) {
    option.selectedValue.value = value
  }
}

const updateStartDate = (value) => {
  startDate.value = value
}

const updateEndDate = (value) => {
  endDate.value = value
}

const handleBooking = () => {
  // Synchroniser une dernière fois avant l'envoi
  syncWithStore()
  
  // Si l'utilisateur n'est pas connecté, ouvrir la modal de connexion
  if (!authStore.isAuthenticated) {
    // Stocker l'intention de réservation
    localStorage.setItem('pendingBooking', 'true')
    router.push({ query: { ...route.query, modal: 'login' } })
    return
  }

  // Si l'utilisateur est connecté, envoyer la réservation directement
  sendBookingRequest()
}

const sendBookingRequest = () => {
  // Remplir les données client avec les infos de l'utilisateur connecté
  if (authStore.user) {
    const nameParts = authStore.user.name?.split(' ') || ['', '']
    const updatedClient = {
      ...bookingStore.bookingForm.Client,
      nom: nameParts.slice(1).join(' ') || '',
      prenom: nameParts[0] || '',
      email: authStore.user.email || ''
    }
    bookingStore.updateBookingForm('Client', updatedClient)
    // Re-synchroniser après mise à jour des données client
    bookingStore.syncFormDataToPayload()
  }
  
  bookingStore.createBooking(bookingStore.bookingForm)
    .then(result => {
      if (result.success) {
        console.log('✅ Réservation créée avec succès:', result.booking)
        console.log('📋 Payload envoyée:', bookingStore.bookingForm)
        // Nettoyer l'intention de réservation
        localStorage.removeItem('pendingBooking')
        router.push('/dashboard')
      } else {
        console.error('❌ Erreur lors de la réservation:', result.error)
      }
    })
}

// Vérifier s'il y a une réservation en attente après connexion
const checkPendingBooking = () => {
  if (localStorage.getItem('pendingBooking') === 'true' && authStore.isAuthenticated) {
    console.log('🔄 Réservation en attente détectée, envoi automatique...')
    // Attendre un peu pour que l'UI se stabilise
    setTimeout(() => {
      sendBookingRequest()
    }, 500)
  }
}

// Watcher pour détecter la connexion de l'utilisateur
watch(() => authStore.isAuthenticated, (isAuthenticated) => {
  if (isAuthenticated) {
    console.log('✅ Utilisateur connecté, vérification des réservations en attente...')
    checkPendingBooking()
  }
})

// Vérifier au montage s'il y a une réservation en attente
onMounted(() => {
  // Synchroniser les données initiales
  syncWithStore()
  // Vérifier les réservations en attente
  checkPendingBooking()

  
  // Debug: Afficher l'état initial
  console.log('🚀 SejourBookingBlock initialisé')
  console.log('👤 Utilisateur connecté:', authStore.isAuthenticated)
  console.log('📋 Payload initiale:', bookingStore.bookingForm)
})
</script>

<template>
  <section data-booking-section class="py-16 sm:py-20 lg:py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header de la section en dehors du bloc blanc -->
      <div class="text-center mb-12 sm:mb-16 relative z-30">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl shadow-lg mb-6">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
          Réservez votre séjour
        </h2>
        <p class="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
          Personnalisez votre expérience et réservez dès maintenant votre aventure au Gabon
        </p>
        
        <!-- Ligne décorative -->
        <div class="mt-8 flex justify-center">
          <div class="w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full shadow-md"></div>
        </div>
      </div>

      <!-- Contenu principal dans le bloc blanc -->
      <div class="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 lg:p-12">
        <!-- Formulaire de réservation -->
        <div class="space-y-8">
          <ParticipantSelector 
            :participants="participants"
            @update:participants="updateParticipants"
          />

          <DateSelector
            :start-date="startDate"
            :end-date="endDate"
            @update:start-date="updateStartDate"
            @update:end-date="updateEndDate"
          />

          <!-- Sections d'options en lignes -->
          <div class="space-y-6">
            <OptionSelector
              v-for="section in optionSections" 
              :key="section.id"
              :title="section.title"
              :options="section.options"
              :selected-value="section.selectedValue.value"
              @update:selected-value="updateOption(section.id, $event)"
            />
          </div>

          <!-- Options supplémentaires -->
          <CheckboxOptions
            title="Options supplémentaires"
            :options="checkboxOptions"
            @update:option="updateCheckboxOption"
          />

          <!-- Récapitulatif -->
          <BookingSummary
            :base-price="basePrice"
            :participants="participants"
            :total-price="totalPrice"
            :option-sections="optionSections"
            :checkbox-options="checkboxOptions"
            :number-of-days="numberOfDays"
          />

          <!-- Bouton de réservation -->
          <Button
            @click="handleBooking"
            :disabled="!startDate || !endDate"
            variant="primary"
            size="lg"
            class="w-full"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Réserver pour {{ totalPrice }}€
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>