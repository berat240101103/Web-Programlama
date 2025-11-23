<template>
<div style="margin-left: auto; margin-right: auto; width: 448px; text-align: center; padding-top: 32px; background-color: #f1eee7;">
<IB :icon="Logo" alt="Logo" width="122" height="40" @click="handleSearch"/>
<div style="display:grid; margin-top: 24px; background-color: #fff; padding: 24px; gap: 18px">
<span style="font-size: 20px; font-weight: 600;">Merhaba!</span>
<span style="font-size: 14px;">Üyelere özel kupon ve fırsatlar seni bekliyor 🤗</span>
<div style="display: flex; padding: 4px; background: #f1eee7; border-radius: 8px;">
<B class="button" style="background: #fff;"><span style="font-size: 16px; font-weight: 700;">Giriş yap</span></B>
<B class="button" style="background: #f1eee7;"><span style="font-size: 16px; font-weight: 700;">Üye ol</span>
    <div style="display: flex; margin: 5px 30px 0; background: #e5ff55; align-items: center; gap: 4px;">
        <I :src="Lira" alt="Lira" width="17" height="14"></I><span style="font-size: 10px; ">500 TL'ye Varan Kupon</span>
    </div>
    </B>
</div>
<LoginForm/>
<IB class="icon" :icon="ic" alt="icon" width="20" height="20" @click="handleSearch"/>
<L href="" style="font-size: 13px; font-weight: 600; color: #f4e; text-align: end; text-decoration-line: none;">Şifremi Unuttum</L>
<B style="font-size: 16px; height: 48px; color: #fff; background: #1c1c1e; border-radius: 6px; margin-top: 12px; font-weight: 700;">Giriş Yap</B>
<div style="display: flex; gap:5px;">
<hr style="height: 1px; width:35%; left:0">
<span style="text-align: center; font-size: 13px;">Diğer Seçenekler</span>
<hr style="height: 1px; width:35%; right:0">
</div>
<div style="display: flex; gap: 8px;">
    <IB class="accs" :icon="Ga" alt="Google" width="24" height="24" @click="handleSearch"/>
    <IB class="accs" :icon="Fa" alt="Facebook" width="24" height="24" @click="handleSearch"/>
    <IB class="accs" :icon="Aa" alt="Apple" width="24" height="24" @click="handleSearch"/>
</div>
<span style="font-size: 12px; font-weight: 600;">Yardıma mı ihtiyacın var?</span>
<span style="font-size: 12px;">0850 333 0011 numarası üzerinden Müşteri Hizmetleri'ni<br> arayabilirsin.</span>
</div>
</div>
</template>

<script setup>
import I from '../components/atoms/Icon.vue'
import B from '../components/atoms/Button.vue'
import IB from '../components/molecules/IconButton.vue'
import L from '../components/atoms/Link.vue'
import LoginForm from '../components/molecules/LoginForm.vue'
import Logo from '../assets/n11_login.svg'
import Lira from '../assets/turklira.png'
import ic from '../assets/hideicon.svg'
import Ga from '../assets/googacc.svg'
import Fa from '../assets/faceacc.svg'
import Aa from '../assets/applacc.svg'
</script>

<style scoped>
.button{
    border: none;
    height: 44px;
    font-size: 16px;
    width: 100%;
    border-radius: 8px;
    font-family: 'Open Sans',sans-serif;
}
.icon{
    position: absolute;
    right: 450px;
    top: 380px;
}
.accs{
    display: flex;
    height: 48px;
    justify-content: center;
    align-items: center;
    flex: 1 0 0;
    border-radius: 6px;
    border: 1px solid #c7c7c7;
    box-sizing: border-box;
}
</style>