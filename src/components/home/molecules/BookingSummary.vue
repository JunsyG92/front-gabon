<script setup>
const props = defineProps({
  basePrice: {
    type: Number,
    required: true
  },
  participants: {
    type: Number,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  },
  optionSections: {
    type: Array,
    required: true
  },
  checkboxOptions: {
    type: Array,
    required: true
  },
  numberOfDays: {
    type: Number,
    default: 0
  }
})

// Fonction pour obtenir les détails d'une option sélectionnée
const getSelectedOptionDetails = (sectionId, selectedValue) => {
  const section = props.optionSections.find(s => s.id === sectionId)
  return section?.options.find(opt => opt.id === selectedValue)
}
</script>

<template>
  <div class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
    <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
      <svg class="w-6 h-6 mr-3 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
      </svg>
      Récapitulatif
    </h3>
    <div class="space-y-3 text-sm">
      <div class="flex justify-between items-center py-2 border-b border-gray-100">
        <span class="text-gray-600">{{ participants }} participant{{ participants > 1 ? 's' : '' }}</span>
        <span class="font-semibold text-gray-900">{{ basePrice * participants }}€</span>
      </div>
      
      <div v-if="numberOfDays > 0" class="flex justify-between items-center py-2 border-b border-gray-100">
        <span class="text-gray-600">{{ numberOfDays }} jour{{ numberOfDays > 1 ? 's' : '' }}</span>
        <span class="font-semibold text-primary-600">x{{ numberOfDays }}</span>
      </div>
      
      <!-- Options radio sélectionnées -->
      <template v-for="section in optionSections" :key="section.id">
        <div 
          v-if="getSelectedOptionDetails(section.id, section.selectedValue.value)?.price > 0" 
          class="flex justify-between items-center py-2 border-b border-gray-100"
        >
          <span class="text-gray-600">
            {{ getSelectedOptionDetails(section.id, section.selectedValue.value)?.name }}
          </span>
          <span class="font-semibold text-gray-900">
            +{{ 
              (section.id === 'accommodation' || section.id === 'meals') 
                ? getSelectedOptionDetails(section.id, section.selectedValue.value)?.price * participants 
                : getSelectedOptionDetails(section.id, section.selectedValue.value)?.price 
            }}€
          </span>
        </div>
      </template>
      
      <!-- Options checkbox sélectionnées -->
      <template v-for="option in checkboxOptions" :key="option.id">
        <div v-if="option.selectedValue.value" class="flex justify-between items-center py-2 border-b border-gray-100">
          <span class="text-gray-600">{{ option.name }}</span>
          <span class="font-semibold text-gray-900">
            +{{ option.perPerson ? option.price * participants : option.price }}€
          </span>
        </div>
      </template>
      
      <div class="pt-4 mt-4 border-t-2 border-primary-200">
        <div class="flex justify-between items-center">
          <span class="text-xl font-bold text-gray-900">Total</span>
          <span class="text-2xl font-bold text-primary-600">{{ totalPrice }}€</span>
        </div>
      </div>
    </div>
  </div>
</template>