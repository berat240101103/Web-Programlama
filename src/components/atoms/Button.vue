<template>
  <button
    :class="['base', Class]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  Class: {
    type: String,
    default: ''
  },
  disabled: Boolean
})

defineEmits(['click'])
</script>

<style scoped>
.base {
  cursor: pointer;
}
.base:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>