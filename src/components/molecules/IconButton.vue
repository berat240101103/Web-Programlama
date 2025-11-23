<template>
  <span
    role="button"
    tabindex="0"
    @click="$emit('click')"
    style="cursor: pointer; "
    aria-label="icon-button"
  >
    <Icon :src="icon" :alt="alt" :width="width" :height="height" style="cursor: inherit;" />
  </span>
</template>

<script setup>
import Icon from '../atoms/Icon.vue'

const props = defineProps({
  icon: { type: String, required: true },
  alt: { type: String, default: '' },
  width: { type: Number, default: 24 },
  height: { type: Number, default: 24 },
})
</script>