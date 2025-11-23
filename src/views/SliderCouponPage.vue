<template>
<div style="margin: 0 auto 16px auto; height: 440px; width: 1180px; border-radius: 8px;">
<Slider :items="Slides" autoplay style=" height: 100%; width: 100%;"></Slider>
</div>
</template>

<script setup>
import Slider from '../components/organisms/Slider.vue'
import img1 from '../assets/prom1.jpg'
import img2 from '../assets/prom2.jpg'
import img3 from '../assets/prom3.jpg'
import img4 from '../assets/prom4.jpg'
import img5 from '../assets/prom5.jpg'
import img6 from '../assets/prom6.webp'
import img7 from '../assets/prom7.jpg'
import img8 from '../assets/prom8.jpg'
import img9 from '../assets/prom9.jpg'
import img10 from '../assets/prom10.webp'
import img11 from '../assets/prom11.jpg'
import img12 from '../assets/prom12.webp'
import img13 from '../assets/prom13.jpg'
import img14 from '../assets/prom14.webp'
import img15 from '../assets/prom15.jpg'
import img16 from '../assets/prom16.webp'
import img17 from '../assets/prom17.jpg'
import img18 from '../assets/prom18.jpg'
const Slides = [img1,img2,img3,img4,img5,img6,img7,img8,img9,img10,img11,img12,img13,img14,img15,img16,img17,img18]
</script>