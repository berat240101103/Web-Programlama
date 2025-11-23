<template>
  <div style="background-color: #ebebeb; display: inline-block;">
  <div style="display: flex;">
  <section style=" padding: 16px; width: 880px; background-color: #fff; margin:20px;">
    <div v-if="cartItems.length === 0" style="display: grid; margin: 0 auto; background-color: #fff; text-align: center; justify-content: center">
      <span style="margin: 72px auto;">Sepetin Boş Görünüyor</span>
      <I :src="nocard" :width="139" :height="168" style="margin: 38px auto 33px;"/>
      <router-link to="/favorites"><B style="background: #1c1c1e; border:none; font-size: 16px; font-weight: 700; color:#fff; width: 211px; padding: 13px 0; border-radius: 6px;">Favorilerime Git</B></router-link>
      <router-link to="/header"><B style="background: #fff; border: none; font-size: 16px; font-weight: 700; margin: 25px 0 38px;">Ana sayfaya Git</B></router-link>
    </div>

    <div v-else>
      <div>
      <h3>Sepetim ({{ cartItems.length }})</h3>
      <div style="display: grid; margin: 0 16px 12px 16px; padding: 16px 0 15px 25px; background: #eff4fa; border: .5px solid #c7c7c7; border-radius: 8px;">
        <span style="font-size: 16px; margin-bottom: 16px;">Sepetinize Özel Öneriler</span>
      <PSlider :items="recproducts" chunk-size="2" class="slideA"/>
      </div>
      </div>
      <div style="padding: 16px;">
      <div v-for="item in cartItems" :key="item.id" style="display: flex; margin-top:40px">
        <div style="display: flex;">
          <CB></CB>
          <ProductCard class="slideB"
            :product="item"
            :isFavorite="false"
          />
        </div>
        <div style="font-weight: 600; left: 490px; top:20px;position: relative;">{{ item.price * item.quantity }} TL</div>

        <div style="display: flex; gap:28px; top:60px; right:235px; position: relative;">
          <div style="display: flex; gap:15px">
            <B
              @click="decreaseQty(item.id)" style="width:24px; height:24px; font-size: 15px; border:none; background-color: #ffe6ff; color: magenta; border-radius:4px;">
              -
            </B>
            <span>{{ item.quantity }}</span>
            <B @click="increaseQty(item.id)"style="width:24px; height:24px; font-size: 15px; border:none; background-color: #ffe6ff; color: magenta; border-radius:4px;">
              +
            </B>
          </div>
          <IB :icon="trash" @click="removeFromCart(item.id)">
        </IB>
        </div>
      </div>
      </div>
      </div>
  </section>
     <div style="display: grid; padding: 16px; width: 280px; height: fit-content; background-color: #fff; margin:20px; text-align: center;">
        <span style="font-size: 16px; font-weight: 600; margin-bottom:16px">Sipariş Özeti</span>
        <div style="padding-top: 17px; font-weight: 600; border-top: 1px solid #f2f2f2; margin:13px 0">
            <span style="font-size: 13px; float:left;">Toplam tutar</span>
            <span style="font-size: 14px; float:right">{{ cartTotal }} TL</span>
        </div>
        <B style="font-size: 17px; border-radius: 6px; border:none; width: 240px; height: 50px; color: #fff; margin: auto; background-color: #1c1c1e; padding: 7px 40px; font-weight: 600;">Ödemeye Geç</B>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CB from '../components/atoms/Checkbox.vue'
import IB from '../components/molecules/IconButton.vue'
import PSlider from '../components/organisms/ProductSlider.vue'
import ProductCard from '../components/molecules/ProductCard.vue'
import I from '../components/atoms/Icon.vue'
import B from '../components/atoms/Button.vue'
import nocard from '../assets/nocard.svg'
import img1 from '../assets/reco1.jpg'
import img2 from '../assets/reco2.jpg'
import img3 from '../assets/reco3.jpg'
import img4 from '../assets/reco4.jpg'
import AAA from '../assets/product1.webp'
import AAB from '../assets/product2.webp'
import trash from '../assets/trashcan.svg'

const cartItems = ref([
  {
    id: 1,
    title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık',
    price: 1692,
    image: AAA,
    quantity: 1
  },
  {
    id: 2,
    title: 'JBL Tune 520BT Bluetooth 5.3 Kulak Üstü Kulaklık',
    price: 1692,
    image: AAB,
    quantity: 2
  }
])

const recproducts = ref([
  { id: 101, title: 'Tefal Ingenio Preference Titanyum 6X Büyük Set 12', price: '13.999 TL', image: img1 },
  { id: 102, title: 'Bosch BCS1041WAC Unlimited 10 Dikey Şarjlı', price: '20.230 TL', image: img2 },
  { id: 103, title: 'Orbus Uzaktan Kumandalı Rgb Şerit Led 5 Metre', price: '179 TL', image: img3 },
  { id: 104, title: '2 Li Lila Yastık Kılıfı Seti 50x70 Cm Yumuşak', price: '100 TL', image: img4 },
])

function increaseQty(id) {
  const item = cartItems.value.find(p => p.id === id)
  if (item) item.quantity++
}

function decreaseQty(id) {
  const item = cartItems.value.find(p => p.id === id)
  if (item && item.quantity > 1) {
    item.quantity--
  }
}

function removeFromCart(id) {
  cartItems.value = cartItems.value.filter(p => p.id !== id)
}

const cartTotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
</script>
<style scoped>
.slideA :deep(.product){
    width: 320px;
    height: fit-content;
    flex-wrap: wrap;
    display: flex;
    border-radius: 8px;
    background-color: #fff;
    border: 1px solid #c7c7c7;
}
.slideA :deep(.product .image){
  width: 75px;
  height: 75px;
  object-fit: cover;
}
.slideA :deep(.product .title) {
  max-width: 190px;
  font-size: 13px;
  padding-top: 12px;
  bottom:20px;
  left:15px;
  position: relative;
  font-weight: 400;
}
.slideA :deep(.product .price) {
  margin-right: 20px;
  font-size: 14px;
  font-weight: 600;
  top :-15px;
  left :90px;
  position: relative;
}
.slideA :deep(.product .favic){
    display: none;
}
.slideA :deep(.product){
    width: 320px;
    height: fit-content;
    flex-wrap: wrap;
    display: flex;
    border-radius: 8px;
    background-color: #fff;
    border: 1px solid #c7c7c7;
}
.slideB {
    display: flex;
}
.slideB :deep(.image){
  width: 64px;
  height: 64px;
  border-radius: 8px;
  border: solid .5px #e0e0e0;
  object-fit: cover;
}
.slideB :deep(.title) {
  max-width: 190px;
  font-size: 13px;
  padding-top: 12px;
  bottom:20px;
  left:15px;
  position: relative;
  font-weight: 400;
}
.slideB :deep(.price) {
    display:none
}
.slideB :deep(.favic){
    display: none;
}
</style>