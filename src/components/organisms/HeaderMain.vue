<template>
<header style="display:block; justify-content:space-between; align-items:center; padding:12px 0px; border-bottom:1px solid #eee; margin-bottom:16px;">
<div style="display:flex; align-items:center; padding:16px 0; gap: 10px;">
<IconButton :icon="Logoicon" :lt="n11" :width="48" :height="48" @click="handleSearch" />
<SearchBar/>
<div>
<IconButton :icon="Locicon" :alt="Location" :width="28" :height="28" @click="handleSearch"/>
</div>
<div style="margin-right:50px;">
 <strong style="display:block; font-size: 10px;">TESLİMAT ADRESİ</strong>  
<Link href="" style="font-size: 13px; font-weight: 600;">Adres Ekle</Link>
</div>
<div>
<router-link to="/cart"><IconButton :icon="Carticon" :alt="sepet" :width="28" :height="28" @click="handleSearch" /></router-link>
<Icon :src="Accicon" :alt="Account" :width="28" :height="28" style="margin-left: 25px;"/>
</div>
<div>
<strong style="display:block; font-size: 10px;">HESABIM</strong>
<router-link to="/signup"><span style="font-size: 13px; font-weight: 600;">Üye Ol</span></router-link>
<router-link to="/login"><span style="margin-left:15px; font-size: 13px; font-weight: 600;">Giriş Yap</span></router-link>
</div>
</div>
<nav>
    <router-link to="/product"><IconButton :icon="icon1" :alt="kategori1" :width="30" :height="30" @click="handleSearch" />Moda</router-link>
    <router-link to="/product"><IconButton :icon="icon2" :alt="kategori2" :width="30" :height="30" @click="handleSearch" />Elektronik</router-link>
    <router-link to="/product"><IconButton :icon="icon3" :alt="kategori3" :width="30" :height="30" @click="handleSearch" />Ev & Yaşam</router-link>
    <router-link to="/product"><IconButton :icon="icon4" :alt="kategori4" :width="30" :height="30" @click="handleSearch" />Anne & Bebek</router-link>
    <router-link to="/product"><IconButton :icon="icon5" :alt="kategori5" :width="30" :height="30" @click="handleSearch" />Kozmetik & Kişisel Bakım</router-link>
    <router-link to="/product"><IconButton :icon="icon6" :alt="kategori6" :width="30" :height="30" @click="handleSearch" />Mücevher & Saat</router-link>
    <router-link to="/product"><IconButton :icon="icon7" :alt="kategori7" :width="30" :height="30" @click="handleSearch" />Spor & Outdoor</router-link>
    <router-link to="/product"><IconButton :icon="icon8" :alt="kategori8" :width="30" :height="30" @click="handleSearch" />Kitap, Film, Müzik, Oyun</router-link>
    <router-link to="/product"><IconButton :icon="icon9" :alt="kategori9" :width="30" :height="30" @click="handleSearch" />Otomotiv & Motosiklet</router-link>
</nav>
</header>
</template>


<script setup>
import Icon from '../atoms/Icon.vue'
import Link from '../atoms/Link.vue'
import IconButton from '../molecules/IconButton.vue'
import SearchBar from '../molecules/SearchBar.vue'
import Logoicon from "../../assets/n11_logo.svg"
import Carticon from "../../assets/cart_icon.svg"
import Locicon from "../../assets/location_icon.svg"
import Accicon from "../../assets/account_icon.svg"
import icon1 from "../../assets/moda.png"
import icon2 from "../../assets/elektronik.png"
import icon3 from "../../assets/evyasam.png"
import icon4 from "../../assets/annebebek.png"
import icon5 from "../../assets/kozmetikkisiselbakim.png"
import icon6 from "../../assets/mucevhersaat.png"
import icon7 from "../../assets/sporoutdoor.png"
import icon8 from "../../assets/kitapfilmmuzikoyun.png"
import icon9 from "../../assets/otomotivmotosiklet.png"
</script>
<style scoped>
nav{
  display: flex;     
  gap: 5px;
}
nav a {
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 5px;                 
}
</style>