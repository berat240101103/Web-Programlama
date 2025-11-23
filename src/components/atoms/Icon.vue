<template>
  <img 
  :src="src" 
  :alt="alt"
  :width="width"
  :height="height"/>
</template>

<script setup>
const props = defineProps({
  src: String,
  alt: String,
  width: {
      type: [Number, String],
      default: 18
    },
  height: {
      type: [Number, String],
      default: 18}
})
</script>
