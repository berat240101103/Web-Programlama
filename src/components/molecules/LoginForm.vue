<template>
<form ..submit.prevent="submit">
<Input class="log" label="Email" placeholder="E-Posta Adresi" style="margin-bottom: 15px;"/>
<Input class="log" label="Parola" placeholder="Şifre"/>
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