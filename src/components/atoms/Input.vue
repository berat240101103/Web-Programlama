<template>
  <input
    :class="[Class]"
    :placeholder="placeholder"
    @input="$emit('update:value', $event.target.value)"
  />
</template>

<script setup>
defineProps({
  placeholder: String,
  Class: String, 
});
</script>