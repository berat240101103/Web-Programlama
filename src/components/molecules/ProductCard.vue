<template>
  <div>
    <Icon class="image" :src="product.image" :alt="product.title" />
    <h4 class="title">{{ product.title }}</h4>
    <span class="price">{{ product.price }}</span>
    <IB class="favic" :icon="isFavorite ? fill : unfill" @click="$emit('toggle-favorite', product.id)" style="background-color: #fff; border: 1px solid #e0e0e0; border-radius: 50%;"/>
  </div>
</template>

<script setup>
import IB from '../molecules/IconButton.vue'
import Icon from '../atoms/Icon.vue'
import fav from '../../assets/fav.svg'
import unfav from '../../assets/unfav.svg'

const props = defineProps({
  product: { type: Object, required: true },
  isFavorite: { type: Boolean, default: false }
})

defineEmits(['toggle-favorite'])
const fill = fav
const unfill = unfav
</script>