import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useBookingStore = defineStore('booking', () => {
  // ===== CONSTANTS (REF) =====
  const bookings = ref([])
  const currentBooking = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const bookingForm = ref({
    // Structure selon le format demandé
    Client: {
      nom: '',
      prenom: '',
      password: '',
      email: '',
      telephone: '',
      passeport: '',
      dateNaissance: 0,
      adresse: {
        ligne1: '',
        ligne2: '',
        ville: '',
        codePostal: '',
        pays: ''
      },
      voyageurs: []
    },
    circuit: {
      destination: '',
      dateDepart: 0,
      dateRetour: 0,
      total: 0,
      options: []
    },
    pieceJointes: [],
    type: ['recto', 'verso', 'visa', 'commande', 'facture'],
  })

  // ===== GETTERS (CONSOMMATEURS DES REF) =====
  const totalBookings = computed(() => bookings.value.length)
  const confirmedBookings = computed(() => 
    bookings.value.filter(booking => booking.status === 'Confirmé')
  )
  const pendingBookings = computed(() => 
    bookings.value.filter(booking => booking.status === 'En attente')
  )
  const recentBookings = computed(() => 
    bookings.value.slice(0, 5).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  )
  const hasError = computed(() => !!error.value)
  const numberOfDays = computed(() => {
    if (!bookingForm.value.startDate || !bookingForm.value.endDate) return 0
    const start = new Date(bookingForm.value.startDate)
    const end = new Date(bookingForm.value.endDate)
    const diffTime = Math.abs(end - start)
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  })

  // ===== MUTATEURS (MODIFICATEURS DES REF) =====
  const setBookings = (bookingsList) => {
    bookings.value = bookingsList
  }

  const addBooking = (booking) => {
    bookings.value.unshift(booking)
  }

  const updateBooking = (bookingId, updates) => {
    const index = bookings.value.findIndex(b => b.id === bookingId)
    if (index !== -1) {
      bookings.value[index] = { ...bookings.value[index], ...updates }
    }
  }

  const removeBooking = (bookingId) => {
    bookings.value = bookings.value.filter(b => b.id !== bookingId)
  }

  const setCurrentBooking = (booking) => {
    currentBooking.value = booking
  }

  const setLoading = (loadingState) => {
    isLoading.value = loadingState
  }

  const setError = (errorMessage) => {
    error.value = errorMessage
  }

  const clearError = () => {
    error.value = null
  }

  const updateBookingForm = (field, value) => {
    bookingForm.value[field] = value
  }

  const resetBookingForm = () => {
    bookingForm.value = {
      Client: {
        nom: '',
        prenom: '',
        password: '',
        email: '',
        telephone: '',
        passeport: '',
        dateNaissance: 0,
        adresse: {
          ligne1: '',
          ligne2: '',
          ville: '',
          codePostal: '',
          pays: ''
        },
        voyageurs: []
      },
      circuit: {
        destination: '',
        dateDepart: 0,
        dateRetour: 0,
        total: 0,
        options: []
      },
      pieceJointes: [],
      type: ['recto', 'verso', 'visa', 'commande', 'facture'],
    }
  }

  // ===== ACTIONS (MÉTHODES APPELÉES DANS LES VUE) =====
  const fetchBookings = () => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        // Mock de données de réservations
        const mockBookings = [
          {
            id: 1,
            service: 'Safari Loango',
            date: '2024-03-15',
            status: 'Confirmé',
            price: '850€',
            participants: 2,
            createdAt: '2024-01-10T10:00:00Z'
          },
          {
            id: 2,
            service: 'Forêt Équatoriale',
            date: '2024-04-20',
            status: 'En attente',
            price: '750€',
            participants: 3,
            createdAt: '2024-01-12T14:30:00Z'
          },
          {
            id: 3,
            service: 'Côte Atlantique',
            date: '2024-05-25',
            status: 'Confirmé',
            price: '950€',
            participants: 1,
            createdAt: '2024-01-15T09:15:00Z'
          }
        ]
        
        setBookings(mockBookings)
        return { success: true, bookings: mockBookings }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors du chargement des réservations'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const createBooking = (bookingData) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1500))
      .then(() => {
        // Mock de création de réservation
        const newBooking = {
          id: Date.now(),
          ...bookingData,
          status: 'Confirmé',
          createdAt: new Date().toISOString(),
          bookingReference: `BK-${Date.now()}`
        }
        
        addBooking(newBooking)
        setCurrentBooking(newBooking)
        
        return { success: true, booking: newBooking }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors de la création de la réservation'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const updateBookingStatus = (bookingId, newStatus) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 800))
      .then(() => {
        updateBooking(bookingId, { status: newStatus })
        
        return { success: true, message: 'Statut mis à jour avec succès' }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors de la mise à jour du statut'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const cancelBooking = (bookingId) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 1000))
      .then(() => {
        updateBooking(bookingId, { status: 'Annulé' })
        
        return { success: true, message: 'Réservation annulée avec succès' }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors de l\'annulation'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const getBookingById = (bookingId) => {
    setLoading(true)
    clearError()
    
    return new Promise(resolve => setTimeout(resolve, 500))
      .then(() => {
        const booking = bookings.value.find(b => b.id === parseInt(bookingId))
        if (!booking) {
          throw new Error('Réservation non trouvée')
        }
        
        setCurrentBooking(booking)
        return { success: true, booking }
      })
      .catch(err => {
        const errorMessage = err.message || 'Erreur lors de la récupération de la réservation'
        setError(errorMessage)
        return { success: false, error: errorMessage }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const calculateTotalPrice = (basePrice = 750) => {
    let total = basePrice * bookingForm.value.participants
    
    // Calculer les suppléments selon les options
    const accommodationPrices = { standard: 0, premium: 150, luxury: 350 }
    const transportPrices = { included: 0, private: 200, helicopter: 800 }
    const mealsPrices = { none: 0, breakfast: 25, 'half-board': 65, 'full-board': 95 }
    const guidePrices = { group: 0, private: 120, expert: 250 }
    
    total += accommodationPrices[bookingForm.value.accommodation] * bookingForm.value.participants
    total += transportPrices[bookingForm.value.transport]
    total += mealsPrices[bookingForm.value.meals] * bookingForm.value.participants
    total += guidePrices[bookingForm.value.guide]
    
    if (bookingForm.value.insurance) {
      total += 45 * bookingForm.value.participants
    }
    
    if (bookingForm.value.photoEquipment) {
      total += 85
    }
    
    // Multiplier par le nombre de jours
    if (numberOfDays.value > 0) {
      total *= numberOfDays.value
    }
    
    return total
  }

  const validateBookingForm = () => {
    const errors = []
    
    if (!bookingForm.value.startDate) {
      errors.push('La date de début est requise')
    }
    
    if (!bookingForm.value.endDate) {
      errors.push('La date de fin est requise')
    }
    
    if (bookingForm.value.startDate && bookingForm.value.endDate) {
      const start = new Date(bookingForm.value.startDate)
      const end = new Date(bookingForm.value.endDate)
      if (start >= end) {
        errors.push('La date de fin doit être après la date de début')
      }
    }
    
    if (bookingForm.value.participants < 1) {
      errors.push('Au moins un participant est requis')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Synchroniser les données UI avec la payload
  const syncFormDataToPayload = () => {
    console.log('🔄 Synchronisation des données du formulaire vers la payload...')
    
    // Mettre à jour les dates (convertir en timestamp)
    if (bookingForm.value.startDate) {
      bookingForm.value.circuit.dateDepart = new Date(bookingForm.value.startDate).getTime()
    }
    if (bookingForm.value.endDate) {
      bookingForm.value.circuit.dateRetour = new Date(bookingForm.value.endDate).getTime()
    }
    
    // Mettre à jour le total
    bookingForm.value.circuit.total = calculateTotalPrice()
    
    // Mettre à jour les options sélectionnées
    bookingForm.value.circuit.options = []
    
    // Ajouter les options sélectionnées
    const accommodationOption = getSelectedOption('accommodation', bookingForm.value.accommodation)
    if (accommodationOption && accommodationOption.price > 0) {
      bookingForm.value.circuit.options.push({
        nom: accommodationOption.name,
        description: accommodationOption.description,
        prix: accommodationOption.price * bookingForm.value.participants
      })
    }
    
    const transportOption = getSelectedOption('transport', bookingForm.value.transport)
    if (transportOption && transportOption.price > 0) {
      bookingForm.value.circuit.options.push({
        nom: transportOption.name,
        description: transportOption.description,
        prix: transportOption.price
      })
    }
    
    const mealsOption = getSelectedOption('meals', bookingForm.value.meals)
    if (mealsOption && mealsOption.price > 0) {
      bookingForm.value.circuit.options.push({
        nom: mealsOption.name,
        description: mealsOption.description,
        prix: mealsOption.price * bookingForm.value.participants
      })
    }
    
    const guideOption = getSelectedOption('guide', bookingForm.value.guide)
    if (guideOption && guideOption.price > 0) {
      bookingForm.value.circuit.options.push({
        nom: guideOption.name,
        description: guideOption.description,
        prix: guideOption.price
      })
    }
    
    // Options supplémentaires
    if (bookingForm.value.insurance) {
      bookingForm.value.circuit.options.push({
        nom: 'Assurance voyage',
        description: 'Couverture complète pendant le voyage',
        prix: 45 * bookingForm.value.participants
      })
    }
    
    if (bookingForm.value.photoEquipment) {
      bookingForm.value.circuit.options.push({
        nom: 'Équipement photo',
        description: 'Appareil photo professionnel et accessoires',
        prix: 85
      })
    }
    
    // Générer les voyageurs selon le nombre de participants
    bookingForm.value.Client.voyageurs = Array.from({ length: bookingForm.value.participants }, (_, index) => ({
      nom: '',
      prenom: `Voyageur ${index + 1}`,
      dateNaissance: 0,
      passeport: ''
    }))
    
    console.log('✅ Synchronisation terminée')
    console.log('📊 Total calculé:', bookingForm.value.circuit.total)
    console.log('👥 Voyageurs générés:', bookingForm.value.Client.voyageurs.length)
  }
  
  // Fonction helper pour récupérer une option sélectionnée
  const getSelectedOption = (sectionId, selectedValue) => {
    const optionSections = {
      accommodation: [
        { id: 'standard', name: 'Standard', price: 0, description: 'Hébergement confortable' },
        { id: 'premium', name: 'Premium', price: 150, description: 'Hébergement de qualité supérieure' },
        { id: 'luxury', name: 'Luxe', price: 350, description: 'Hébergement haut de gamme' }
      ],
      transport: [
        { id: 'included', name: 'Transport inclus', price: 0, description: 'Transport en groupe' },
        { id: 'private', name: 'Transport privé', price: 200, description: 'Véhicule privé avec chauffeur' },
        { id: 'helicopter', name: 'Hélicoptère', price: 800, description: 'Transport en hélicoptère' }
      ],
      meals: [
        { id: 'none', name: 'Sans repas', price: 0, description: 'Repas non inclus' },
        { id: 'breakfast', name: 'Petit-déjeuner', price: 25, description: 'Petit-déjeuner inclus' },
        { id: 'half-board', name: 'Demi-pension', price: 65, description: 'Petit-déjeuner et dîner' },
        { id: 'full-board', name: 'Pension complète', price: 95, description: 'Tous les repas inclus' }
      ],
      guide: [
        { id: 'group', name: 'Guide groupe', price: 0, description: 'Guide partagé' },
        { id: 'private', name: 'Guide privé', price: 120, description: 'Guide personnel' },
        { id: 'expert', name: 'Guide expert', price: 250, description: 'Guide spécialisé' }
      ]
    }
    
    return optionSections[sectionId]?.find(opt => opt.id === selectedValue)
  }

  return {
    // Constants (ref)
    bookings,
    currentBooking,
    isLoading,
    error,
    bookingForm,
    
    // Getters
    totalBookings,
    confirmedBookings,
    pendingBookings,
    recentBookings,
    hasError,
    numberOfDays,
    
    // Mutateurs
    setBookings,
    addBooking,
    updateBooking,
    removeBooking,
    setCurrentBooking,
    setLoading,
    setError,
    clearError,
    updateBookingForm,
    resetBookingForm,
    
    // Actions
    fetchBookings,
    createBooking,
    updateBookingStatus,
    cancelBooking,
    getBookingById,
    calculateTotalPrice,
    validateBookingForm,
    syncFormDataToPayload
  }
})