<template>
  <h3 style="font-size: 24px; margin-bottom: 70px;">⭐ Popüler Ürünler ⭐ ›</h3>
  <section>
    <PSlider class="slid"
      :items="products"
      :favorites="favorites"
      :chunk-size="6"
      @toggle-favorite="toggleFavorite"
    />
  </section>
</template>

<script setup>
import { ref} from 'vue'
import PSlider from '../components/organisms/ProductSlider.vue'
import img1 from '../assets/reco1.jpg'
import img2 from '../assets/reco2.jpg'
import img3 from '../assets/reco3.jpg'
import img4 from '../assets/reco4.jpg'
import img5 from '../assets/reco5.jpg'
import img6 from '../assets/reco6.jpg'
import img7 from '../assets/reco7.jpg'
import img8 from '../assets/reco8.jpg'
import img9 from '../assets/reco9.jpg'
import img10 from '../assets/reco10.jpg'
import img11 from '../assets/reco11.jpg'

const products = ref([
  { id: 101, title: 'Tefal Ingenio Preference Titanyum 6X Büyük Set 12', price: '13.999 TL', image: img1 },
  { id: 102, title: 'Bosch BCS1041WAC Unlimited 10 Dikey Şarjlı', price: '20.230 TL', image: img2 },
  { id: 103, title: 'Orbus Uzaktan Kumandalı Rgb Şerit Led 5 Metre', price: '179 TL', image: img3 },
  { id: 104, title: '2 Li Lila Yastık Kılıfı Seti 50x70 Cm Yumuşak', price: '100 TL', image: img4 },
  { id: 105, title: 'Aura Metal Tekli Beyaz Sarkıt Avize Retro Rustik', price: '389,84 TL', image: img5 },
  { id: 106, title: 'Philips Azur 8000 Serisi DST8050/20 3000 W', price: '6.299 TL', image: img6 },
  { id: 107, title: 'Braun IRT 6520 Thermoscan 7 Ateş Ölçer', price: '2.820 TL', image: img7 },
  { id: 108, title: 'GameBooster GB-27F165FF 27" 160Hz Fast IPS 0.5', price: '4.099 TL', image: img8 },
  { id: 109, title: 'Nothing Cmf Buds 2 Kablosuz Kulakiçi Kulaklık', price: '1.499 TL', image: img9 },
  { id: 110, title: '2li Seramik Başlangıç Seti 7- 5li Ahşap Ebeşuar', price: '244,63 TL', image: img10 },
  { id: 111, title: 'Nicoletta Yüksek Bel Kadın Külot 5li - Çok Renkli', price: '274,50 TL', image: img11 },
])

const favorites = ref([])

function toggleFavorite(id) {
  if (favorites.value.includes(id)) {
    favorites.value = favorites.value.filter(f => f !== id)
  } else {
    favorites.value.unshift(id)
  }
}
</script>
<style scoped>
.slid :deep(.product .image){
  width: 182px;
  height: 180px;
  object-fit: cover;
}
.slid :deep(.product .title) {
  font-size: 13px;
  bottom:20px;
  left:15px;
  position: relative;
  font-weight: 400;
}
.slid :deep(.product .price) {
  font-size: 20px;
  font-weight: 600;
  top:35px;
  left:20px;
  position: relative;
}
.slid :deep(.product .favic){
  padding:15px 6px 3px;
  bottom: 230px;
  left: 70px;
  position: relative;
}
</style>