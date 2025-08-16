<script setup>
import Button from '../../common/atoms/Button.vue'

defineProps({
  sejour: {
    type: Object,
    required: true
  }
})

const scrollToBooking = () => {
  const bookingSection = document.querySelector('[data-booking-section]')
  if (bookingSection) {
    bookingSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
}
</script>

<template>
  <div class="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-4 sm:p-6 border border-gray-100">
    <h4 class="font-bold text-gray-900 mb-4">Réservation</h4>
    <div class="space-y-3 text-sm">
      <div class="flex justify-between">
        <span class="text-gray-600">Prix par personne</span>
        <span class="font-bold text-gray-900">{{ sejour.price }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Durée</span>
        <span class="font-bold text-gray-900">{{ sejour.duration }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Disponibilité</span>
        <span class="font-bold text-green-600">Toute l'année</span>
      </div>
    </div>
    
    <Button variant="primary" class="w-full mt-4" @click="scrollToBooking">
      Réserver maintenant
    </Button>
  </div>
</template>