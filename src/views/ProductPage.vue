<template>
  <div class="product-page" style="max-width: 1200px; margin: 0 auto; padding: 24px;">
    
    <div class="product-main" style="display: flex; gap: 32px; flex-wrap: wrap;">
      
      <div class="product-image" style="flex: 1; min-width: 300px;">
        <img :src="product.image" :alt="product.title" style="width: 500px; object-fit: cover; border-radius: 8px;" />
      </div>
      
      <div class="product-details" style="flex: 1; min-width: 300px; display: flex; flex-direction: column;">
        <h1 style="font-size: 20px; font-weight: 700;">{{ product.title }}</h1>
        <I :src="star" width="95" height="20"></I>
        <span style="margin-top:150px; font-size: 28px; font-weight: 600; color: #1c1c1e;">{{ product.price }} TL</span>
        <p style="font-size: 16px; color: #555;">{{ product.description }}</p>

        <div style="display: flex; gap: 12px; align-items: center;">
          <Button style="font-size: 17px; border-radius: 6px; border:none; width: 550px; height: 50px; color: #fff; margin: auto; background-color: #1c1c1e; padding: 7px 40px; font-weight: 600;" @click="addToCart">+ Sepete Ekle</Button>
        </div>
      </div>

    </div>

    <div class="similar-products" style="margin: 48px 0 0 48px;">
      <h2 style="font-size: 22px; font-weight: 700; margin-bottom: 16px;"></h2>
      <ProductSlider :items="similarProducts" class="slideC"/>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import IB from '../components/molecules/IconButton.vue'
import Button from '../components/atoms/Button.vue'
import Input from '../components/atoms/Input.vue'
import ProductSlider from '../components/organisms/ProductSlider.vue'
import AAA from '../assets/product1.webp'
import AAB from '../assets/product2.webp'
import AAC from '../assets/product3.webp'
import AAD from '../assets/product4.webp'
import star from '../assets/fivestar.png'
import I from '../components/atoms/Icon.vue'

const product = ref({
  id: 1,
  title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık',
  image: AAD,
  price: '1,692',
})

const similarProducts = ref([
  { id: 1, title: '', image: AAA, price: '' },
  { id: 2, title: '', image: AAB, price: '' },
  { id: 3, title: '', image: AAC, price: '' },
  { id: 4, title: '', image: AAD, price: '' }
])

const favorites = ref([1, 3]) 
const isFavorite = ref(favorites.value.includes(product.value.id))

const fillIcon = '/icons/fill-heart.svg'
const unfillIcon = '/icons/unfill-heart.svg'

const quantity = ref(1)

function toggleFavorite() {
  isFavorite.value = !isFavorite.value
  if (isFavorite.value) favorites.value.push(product.value.id)
  else favorites.value = favorites.value.filter(id => id !== product.value.id)
}

function addToCart() {
  alert(`${product.value.title} sepete eklendi! Adet: ${quantity.value}`)
}
</script>
<style scoped>
.slideC :deep(.slider){
    width:500px;
}
.slideC :deep(.product .image){
  width: 70px;
  height: 86px;
  border-radius: 8px;
  border-width: 2px;
  border: solid .5px #f4e;
  object-fit: cover;
}
.slideC :deep(.product .title) {
    display:none
}
.slideC :deep(.product .price) {
    display:none
}
.slideC :deep(.product .favic){
    display: none;
}
</style>