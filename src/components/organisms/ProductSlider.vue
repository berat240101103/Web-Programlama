<template>
  <div class="slider relative">
    <div>
      <div v-for="(chunk, index) in chunkedItems"
        :key="index"
        class="slide"
        v-show="index === currentIndex"
      >
        <ProductCard class="product"
          v-for="product in chunk"
          :key="product.id"
          :product="product"
          :isFavorite="favorites.includes(product.id)"
          @toggle-favorite="onToggleFavorite(product.id)"
        />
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

    <div>
      <span
        v-for="(chunk, index) in chunkedItems"
        :key="index"
        :class="index === currentIndex ? 'bg-gray-800' : 'bg-gray-400'"
        @click="goTo(index)"
      ></span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed} from 'vue'
import ProductCard from '../molecules/ProductCard.vue'
import Button from '../atoms/Button.vue'

const props = defineProps({
  items: { type: Array, required: true },
  favorites: { type: Array, default: () => [] },
  chunkSize: { type: Number, default: 3 } 
})

function onToggleFavorite(id) {
  emit('toggle-favorite', id)
}

const emit = defineEmits(['toggle-favorite'])

const currentIndex = ref(0)

const chunkedItems = computed(() => {
  const result = [];
  const size = props.chunkSize;
  for (let i = 0; i < props.items.length; i += size) {
    result.push(props.items.slice(i, i + size));
  }
  return result;
})

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % chunkedItems.value.length
}
const prev = () => {
  currentIndex.value = (currentIndex.value - 1 + chunkedItems.value.length) % chunkedItems.value.length
}
const goTo = (index) => {
  currentIndex.value = index
}
</script>

<style scoped>
.slider {
  position: relative;
  width: 100%;
}

.slider-inner {
  display:flex;
  overflow: hidden;
}

.slide {
  display: flex;
  justify-content: center;
  gap:16px;
  height: auto;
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
.product :deep(.image){
  width: 182px;
  height: 180px;
  object-fit: cover;
}
.product :deep(.title) {
  font-size: 13px;
  bottom:20px;
  left:15px;
  position: relative;
  font-weight: 400;
}
.product :deep(.price) {
  font-size: 20px;
  font-weight: 600;
  top:35px;
  left:20px;
  position: relative;
}
.product :deep(.favic){
  padding:15px 6px 3px;
  bottom: 230px;
  left: 70px;
  position: relative;
}
</style>