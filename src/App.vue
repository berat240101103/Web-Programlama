<template>
<div class="app-layout" style="display:flex; min-height:100vh; font-family: 'Open Sans',sans-serif;">
<aside style="width:200px; border-right:1px solid #eee; padding:20px; background:#fafafa;">
<h3 style="margin-top:0">Components</h3>
<ul style="list-style:none; padding:0; margin:12px 0;">
<li v-for="item in nav" :key="item.path" style="margin:10px 0;">
<router-link :to="item.path" style="text-decoration:none; color:#333;">{{ item.label }}</router-link>
</li>
</ul>
</aside>


<main style="flex:1; padding:24px;">
<router-view />
</main>
</div>
</template>


<script setup>
const nav = [
{ label: 'Header', path: '/header' },
{ label: 'Footer', path: '/footer' },
{ label: 'Login', path: '/login' },
{ label: 'Sign-Up', path: '/signup' },
{ label: 'Ürün Sayfası', path: '/product' },
{ label: 'Sepet', path: '/cart' },
{ label: 'Slider (Promosyon)', path: '/slider-coupon' },
{ label: 'Slider (Ürün önerileri)', path: '/slider-recommend' },
{ label: 'Favoriler', path: '/favorites' },
{ label: 'Kampanyalar', path: '/campaigns' },
]
</script>