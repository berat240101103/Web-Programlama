<template>
<div style="display:flex; border-bottom: 1px solid #e0e0e0; font-weight: 700; font-size: 14px;">
<span style="margin-right: 30px; padding:15px 10px; border-bottom: 3px solid #f4e;">Favorilerim</span>
<span style="padding:15px 10px; color: #707070;"> Listelerim</span>
</div>
<FavoritesList/>
</template>


<script setup>
import FavoritesList from '../components/organisms/FavoritesList.vue'
</script>