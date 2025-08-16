<script setup>
import { ref } from 'vue'

const props = defineProps({
  participants: {
    type: Number,
    required: true
  },
  maxParticipants: {
    type: Number,
    default: 10
  }
})

const emit = defineEmits(['update:participants'])

const decreaseParticipants = () => {
  if (props.participants > 1) {
    emit('update:participants', props.participants - 1)
  }
}

const increaseParticipants = () => {
  if (props.participants < props.maxParticipants) {
    emit('update:participants', props.participants + 1)
  }
}
</script>

<template>
  <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
    <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center"> 
      <svg class="w-6 h-6 mr-3 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>
      Participants
    </h3>
    
    <!-- Sélecteur de nombre -->
    <div class="flex items-center justify-center space-x-6 mb-8">
      <button
        @click="decreaseParticipants"
        :disabled="participants <= 1"
        class="w-12 h-12 bg-primary-100 hover:bg-primary-200 border border-primary-300 rounded-full flex items-center justify-center text-primary-600 hover:text-primary-700 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
        </svg>
      </button>
      <div class="text-center">
        <div class="text-4xl font-bold text-gray-900 mb-1">{{ participants }}</div>
        <div class="text-sm text-gray-600">participant{{ participants > 1 ? 's' : '' }}</div>
      </div>
      <button
        @click="increaseParticipants"
        :disabled="participants >= maxParticipants"
        class="w-12 h-12 bg-primary-100 hover:bg-primary-200 border border-primary-300 rounded-full flex items-center justify-center text-primary-600 hover:text-primary-700 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
        </svg>
      </button>
    </div>
  </div>
</template>