<script setup>
  import { computed } from "vue"

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'glass', 'elevated'].includes(value)
  },
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  hover: {
    type: Boolean,
    default: true
  }
})

const cardClasses = computed(() => {
  const base = 'rounded-xl transition-all duration-300'
  
  const variants = {
    default: 'bg-white border border-neutral-200 shadow-md',
    glass: 'bg-white/25 backdrop-blur-lg border border-white/20 shadow-glass',
    elevated: 'bg-white shadow-airbnb'
  }
  
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }
  
  const hoverEffect = props.hover ? 'hover:shadow-airbnb-hover hover:-translate-y-1' : ''
  
  const hoverEffectNoScale = props.hover ? 'hover:shadow-airbnb-hover' : ''
  
  return `${base} ${variants[props.variant]} ${paddings[props.padding]} ${hoverEffectNoScale}`
})
</script>

<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>