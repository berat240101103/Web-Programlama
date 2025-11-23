<template>
<form ..submit.prevent="submit">
<div style="display: flex; gap: 8px;">
    <Input class="log" label="firstName" placeholder="Ad"/>
    <Input class="log" label="lastName" placeholder="Soyad (İsteğe Bağlı)" style="margin-bottom: 15px;"/>
</div>
<Input class="log" label="Email" placeholder="E-Posta Adresi" style="margin-bottom: 15px;"/>
<div style="display: flex; gap: 8px">
    <Input class="log lim" label="code" placeholder="Ülke Kodu" value="TR(+90)" width="5px"/>
    <Input class="log" label="number" placeholder="Telefon Numarası" style="margin-bottom: 15px;"/>
</div>
<Input class="log" label="parola" placeholder="Şifre"/>
<ul style="display: flex; gap: 30px; font-size: 11px; color: #6b6b6b; margin-top:5; padding-left:25px;">
  <li> 6-15 karakter </li><li> En az 1 rakam </li><li> En az 1 harf </li>
</ul>
</form>
</template>


<script setup>
import { ref } from 'vue'
import Input from '../atoms/Input.vue'
const email = ref('')
const password = ref('')
function submit(){ alert(`Giriş: ${email.value}`) }
</script>

<style scoped>
.lim{
    max-width: 112px;
}
.log{
    align-items: center;
    width: 100%;
    display: flex;
    height: 48px;
    border-radius: 6px;
    border: .5px solid #b3bbcb;
    box-sizing: border-box;
    font-size: 14px;
    font-family: inherit;
}
</style>