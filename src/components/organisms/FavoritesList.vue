<template>
  <div>
    <template v-if="favorites.length">
        <div style="display:flex; font-size: 13px; border-bottom: 1px solid #e0e0e0; padding: 8px; gap: 10px; ">
        <span style="padding:15px 10px;"> Kategoriler:</span>
        <B style="height: 40px; border-radius: 6px; color: #f4e;font-weight: 600; background: #ffeffd; border: 2px solid #f4e;">Tümü</B>
        <B style="height: 40px; border-radius: 6px; background: #fff; border: 1px solid #707070;">Elektronik</B>
        </div>
        <div style="display: flex; flex-direction: column; padding: 16px;">
        <div v-for="product in favorites" :key="product.id" style=" height:110px ;border-bottom: .5px solid #c7c7c7; margin-bottom: 16px; position: relative;">
            <ProductCard style="display:flex;"
            class="product"
            :product="product"
            :isFavorite="true"
            @toggle-favorite="removeFavorite"
            />
            <B style=" display: flex; border-radius: 6px; border:none; bottom: 65px; position: relative; width: 160px; height: 32px; font-size: 13px; color: #fff; margin-left: auto; background-color: #1c1c1e; padding: 7px 40px; font-weight: 600;">Sepete Ekle</B>
            <div style="position: relative; bottom: 75px; left: 100px; display:inline">
                <I :src="star" width="70" height="15"/>
                <span style="color: grey; font-size: 12px; margin-left: 5px;">(2,500)<br>Ücretsiz Kargo</span>
            </div>
        </div>
        </div>
    </template>
    <template v-else>
      <div>
        <div style="display: grid; text-align: center;">
            <I :src="nofav" width="119" height="110" style="margin: 72px auto 0 auto"/>
            <span style="margin-top: 24px; font-weight: 700; font-size: 20px;">Favori Ürünlerini Takip Et!</span>
            <span style="color: #707070; margin-top: 4px;font-weight: 400; font-size: 16px;">Hoşuna giden ürünü favorilerine ekle, fiyatı düştüğünde hemen haberin olsun!</span>
      </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from '../molecules/ProductCard.vue'
import I from '../atoms/Icon.vue'
import nofav from '../../assets/nofav.svg'
import B from '../atoms/Button.vue'
import AAA from '../../assets/product1.webp'
import AAB from '../../assets/product2.webp'
import AAC from '../../assets/product3.webp'
import AAD from '../../assets/product4.webp'
import star from '../../assets/fivestar.png'

const favorites = ref([
{id: 1, title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık', price: '1,692TL', image: AAA },
{id: 2, title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık', price: '1,682TL', image: AAB },
{id: 3, title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık', price: '1,672TL', image: AAC },
{id: 4, title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık', price: '1,692TL', image: AAD }])

function addFavorite(product) {
  favorites.value.unshift(product) 
}

function toggleFavorite(productId) {
  const index = favorites.value.findIndex(p => p.id === productId)
  if (index >= 0) favorites.value.splice(index, 1)
  else {
    const product = allProducts.find(p => p.id === productId)
    if (product) favorites.value.push(product)
  }
}

function removeFavorite(productId) {
  favorites.value = favorites.value.filter(p => p.id !== productId)
}
</script>

<style scoped>
.product :deep(.image) {
  border: .5px solid #e0e0e0;
  width: 88px;
  height: 88px;
  object-fit: cover;
  border-radius: 8px;
}
.product :deep(.title) {
  font-size: 14px;
  bottom:20px;
  left:15px;
  position: relative;
  font-weight: 400;
}
.product :deep(.price) {
  font-size: 20px;
  font-weight: 600;
  top:30px;
  left:230px;
  position: relative;
}
.product :deep(.favic) {
  left:60px;
  top: 10px;
  padding:7px 6px 3px;
  align-self: end;
  position: relative;
}
</style>