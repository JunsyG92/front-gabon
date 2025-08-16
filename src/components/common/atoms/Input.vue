<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
}

const handleFocus = (event) => {
  emit('focus', event)
}

const handleBlur = (event) => {
  emit('blur', event)
}
</script>

<template>
  <div class="w-full">
    <label v-if="label" class="block text-sm font-medium text-neutral-700 mb-2">
      {{ label }}
      <span v-if="required" class="text-terre-500">*</span>
    </label>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :class="[
        'w-full px-4 py-3.5 border-2 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-1 text-gray-900 placeholder-gray-500',
        error 
          ? 'border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50' 
          : 'border-gray-300 focus:border-green-500 focus:ring-green-200 hover:border-gray-400 focus:shadow-lg',
        disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'bg-white hover:shadow-md'
      ]"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    <p v-if="error" class="mt-2 text-sm text-red-600 font-medium">{{ error }}</p>
  </div>
</template>