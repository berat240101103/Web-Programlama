<template>
  <div class="slider">
    <div class="slider-inner">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="slide"
        v-show="index === currentIndex"
      >
        <I :src="item" alt="" class="slide-image" />
      </div>

      <Button
        Class="slider-arrow slider-arrow--left"
        @click="prev"
      >
        ‹
      </Button>

      <Button
        Class="slider-arrow slider-arrow--right"
        @click="next"
      >
        ›
      </Button>
    </div>

    <div class="slider-dots">
      <span
        v-for="(item, index) in items"
        :key="index"
        :class="['dot', { active: index === currentIndex }]"
        @click="goTo(index)"
      ></span>
    </div>
  </div>
</template>

<script setup>
import { ref,onMounted, onBeforeUnmount } from 'vue'
import Button from '../atoms/Button.vue'
import I from '../atoms/Icon.vue'

const props = defineProps({
  items: { type: Array, required: true },
  autoplay: { type: Boolean, default: false },
  interval: { type: Number, default: 4000 }
})

const currentIndex = ref(0)
let timer = null

function prev() {
  currentIndex.value =
    currentIndex.value === 0
      ? props.items.length - 1
      : currentIndex.value - 1
}

function next() {
  currentIndex.value =
    (currentIndex.value + 1) % props.items.length
}

function goTo(i) {
  currentIndex.value = i
}
onMounted(() => {
  if (props.autoplay) {
    timer = setInterval(next, props.interval)
  }
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.slider {
  position: relative;
  width: 100%;
}

.slider-inner {
  aspect-ratio: 16 / 9;   
  overflow: hidden;
}

.slide {
  width: 100%;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slider-arrow {
  position: absolute;
  top: 50%;
  border-radius: 50%;
  height: 48px;
  width: 48px;
  font-size: 32px; 
  transform: translateY(-50%);
  border: none;
  background: #fff;
  cursor: pointer;
}

.slider-arrow--left {
  left: 16px;
}

.slider-arrow--right {
  right: 16px;
}

.slider-dots {
  position: absolute;
  bottom: 12px;         
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
}

.dot {
  width: 10px;
  height: 10px;
  border: 1px solid #fff;
  background: #bbb;
  border-radius: 50%;
  cursor: pointer;
}

.dot.active {
  background: #1c1c1e;
}
</style>