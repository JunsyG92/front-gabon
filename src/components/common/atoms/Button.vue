<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])

const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<template>
  <button 
    :class="['inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 border-0 cursor-pointer disabled:cursor-not-allowed', {
      'bg-gradient-to-r from-[#0052a3] to-[#003d7a] text-white hover:from-[#003d7a] hover:to-[#002952] focus:ring-primary-500 shadow-lg hover:shadow-2xl disabled:opacity-60 disabled:shadow-md': variant === 'primary',
      'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white/50 focus:ring-white/50 shadow-md hover:shadow-xl disabled:opacity-60': variant === 'secondary',
      'bg-transparent text-primary-600 border-2 border-gray-300 hover:bg-primary-50 hover:border-primary-600 focus:ring-primary-500 disabled:opacity-60': variant === 'outline',
      'px-4 py-2.5 text-sm min-h-[40px]': size === 'sm',
      'px-6 py-3.5 text-base min-h-[48px]': size === 'md',
      'px-8 py-4 text-lg min-h-[56px]': size === 'lg'
    }]"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <div v-if="loading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
    <slot />
  </button>
</template>