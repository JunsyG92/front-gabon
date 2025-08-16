<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  options: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:option'])

const updateOption = (optionId, value) => {
  emit('update:option', { optionId, value })
}
</script>

<template>
  <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
    <h3 class="text-xl font-bold text-gray-900 mb-6">{{ title }}</h3>
    <div class="space-y-3">
      <label 
        v-for="option in options" 
        :key="option.id"
        class="relative flex items-center p-4 bg-white rounded-xl border-2 cursor-pointer hover:border-primary-300 transition-all duration-200 hover:shadow-md group w-full"
        :class="{ 
          'border-primary-500 bg-primary-50 shadow-md': option.selectedValue.value,
          'border-gray-200': !option.selectedValue.value
        }"
      >
        <input
          :checked="option.selectedValue.value"
          @change="updateOption(option.id, $event.target.checked)"
          type="checkbox"
          class="sr-only"
        />
        
        <div class="flex items-center space-x-4 flex-1">
          <span class="text-2xl">{{ option.icon }}</span>
          <div class="flex-1">
            <h4 class="font-semibold text-gray-900 mb-1">{{ option.name }}</h4>
            <p class="text-sm text-gray-600">{{ option.description }}</p>
          </div>
          <span class="text-primary-600 font-bold text-lg flex-shrink-0">
            +{{ option.price }}€{{ option.perPerson ? '/pers' : '' }}
          </span>
        </div>
        
        <!-- Checkbox -->
        <div class="ml-4 flex-shrink-0">
          <div 
            class="w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200"
            :class="{ 
              'border-primary-500 bg-primary-500': option.selectedValue.value,
              'border-gray-300 group-hover:border-primary-300': !option.selectedValue.value
            }"
          >
            <svg 
              v-if="option.selectedValue.value"
              class="w-3 h-3 text-white" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
            </svg>
          </div>
        </div>
      </label>
    </div>
  </div>
</template>