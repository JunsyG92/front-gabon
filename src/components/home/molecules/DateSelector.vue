<script setup>
import { computed, ref, onMounted } from 'vue'

const props = defineProps({
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:startDate', 'update:endDate'])

const today = ref('')

onMounted(() => {
  // Obtenir la date d'aujourd'hui au format YYYY-MM-DD
  const now = new Date()
  today.value = now.toISOString().split('T')[0]
})

const numberOfDays = computed(() => {
  if (!props.startDate || !props.endDate) return 0
  const start = new Date(props.startDate)
  const end = new Date(props.endDate)
  const diffTime = Math.abs(end - start)
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
})

const minEndDate = computed(() => {
  return props.startDate || today.value
})

const updateStartDate = (value) => {
  // Si la nouvelle date de début est après la date de fin, reset la date de fin
  if (props.endDate && value > props.endDate) {
    emit('update:endDate', '')
  }
  emit('update:startDate', value)
}

const updateEndDate = (value) => {
  emit('update:endDate', value)
}
</script>

<template>
  <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
    <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
      <svg class="w-6 h-6 mr-3 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
      Dates du voyage
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="space-y-2">
        <label class="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
        <input
          :value="startDate"
          @input="updateStartDate($event.target.value)"
          :min="today"
          type="date"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
        />
      </div>
      <div class="space-y-2">
        <label class="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
        <input
          :value="endDate"
          @input="updateEndDate($event.target.value)"
          :min="minEndDate"
          type="date"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
        />
      </div>
    </div>
    <div v-if="numberOfDays > 0" class="mt-4 text-center p-3 bg-primary-50 rounded-lg">
        <span class="text-primary-700 font-semibold">
          Durée: {{ numberOfDays }} jour{{ numberOfDays > 1 ? 's' : '' }}
        </span>
    </div>
  </div>
</template>