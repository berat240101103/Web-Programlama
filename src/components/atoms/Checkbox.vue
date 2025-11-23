<template>
  <label
    class="checkbox-wrapper"
    :class="[Class, { 'checkbox--disabled': disabled }]"
  >
    <input
      type="checkbox"
      class="checkbox-input"
      :checked="modelValue"
      :disabled="disabled"
      :name="name"
      :value="value"
      @change="onChange"
    />
    <span class="checkbox-box"></span>
    <span v-if="label" class="checkbox-label">
      {{ label }}
    </span>
  </label>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  label: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: ''
  },
  value: {
    type: [String, Number, Boolean],
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  Class: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

function onChange(event) {
  const checked = event.target.checked
  emit('update:modelValue', checked)
  emit('change', checked)
}
</script>

<style scoped>
.checkbox-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-size: 14px;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox-box {
  margin-right: 5px;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 2px solid #b4b4b4;;
  display: inline-block;
  position: relative;
  transition: .2s;
}

.checkbox-input:checked + .checkbox-box {
  background-color: #1c1c1e;
  border-color: #1c1c1e;
}

.checkbox-input:checked + .checkbox-box::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 3px;
  width: 4px;
  height: 9px;
  border: solid #fff;
  border-width: 0 3px 3px 0;
  transform: rotate(45deg);
}

.checkbox-label {
  color: #1c1c1e;
}

/* Disabled state */
.checkbox--disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>