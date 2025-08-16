<script setup>
import Card from '../atoms/Card.vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: 'text-forest-600'
  }
})
</script>

<template>
  <Card variant="glass" class="text-center">
    <div class="text-3xl sm:text-4xl mb-4 transition-transform duration-300 group-hover:scale-110">
      {{ icon }}
    </div>
    <h3 class="text-lg sm:text-xl font-bold mb-3" :class="color">
      {{ title }}
    </h3>
    <p class="text-sm sm:text-base text-neutral-600 leading-relaxed">
      {{ description }}
    </p>
  </Card>
</template>