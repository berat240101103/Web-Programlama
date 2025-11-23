<template>
<div style="margin-left: auto; margin-right: auto; width: 448px; text-align: center; padding-top: 32px; background-color: #f1eee7;">
<IB :icon="Logo" alt="Logo" width="122" height="40" @click="handleSearch"/>
<div style="display:grid; margin-top: 24px; background-color: #fff; padding: 24px; gap: 18px">
<span style="font-size: 20px; font-weight: 600;">Merhaba!</span>
<span style="font-size: 14px;">Üyelere özel kupon ve fırsatlar seni bekliyor 🤗</span>
<div style="display: flex; padding: 4px; background: #f1eee7; border-radius: 8px;">
<B class="button" style="background: #f1eee7;"><span style="font-size: 16px; font-weight: 700;">Giriş yap</span></B>
<B class="button" style="background: #fff;"><span style="font-size: 16px; font-weight: 700;">Üye ol</span>
    <div style="display: flex; margin: 5px 30px 0; background: #e5ff55; align-items: center; gap: 4px;">
        <I :src="Lira" alt="Lira" width="17" height="14"></I><span style="font-size: 10px; ">500 TL'ye Varan Kupon</span>
    </div>
    </B>
</div>
    <div style="display: flex; background: #e5ff55; align-items: center; gap: 6px; padding: 8px; margin-bottom: -5px;">
        <I :src="Lira" alt="Lira" width="20" height="17"></I><span style="font-size: 12px; ">Yeni Üyelere Özel Toplam 500 TL’ye Varan Kupon!</span>
    </div>
<SignUpForm/>
<span style="text-align:start; margin-bottom: -10px; font-size: 12px;">Cinsiyet (İsteğe Bağlı)</span>
<div style="display: flex; gap:8px ;">
<B style="width: 100%; height: 40px; padding: 12px; border-radius: 6px; border: 1px solid #b3bbcb; background: #fff; ">Kadın</B>
<B style="width: 100%; height: 40px; padding: 12px; border-radius: 6px; border: 1px solid #b3bbcb; background: #fff; ">Erkek</B>
</div>
<IB class="icon" :icon="ic" alt="icon" width="20" height="20" @click="handleSearch"/>
<div style="display: flex; flex-direction: column; font-size: 13px; text-align:start;">
<p style="margin: 5px 0;"><CB label=""/><L href="">Üyelik Sözleşmesi</L> şartlarını okudum ve kabul ediyorum.</p>
<p style="margin: 5px 0;"><CB label=""/><span style="align-items: center;">n11'in bana özel sunduğu kampanya ve fırsatlardan haberdar olmak istiyorum.</span></p>
<p style="margin: 5px 0;">KVKK kapsamının detaylarına, şartlarının yer aldığı sayfamızdan <L href="">n11 Kişisel Verilerin Korunması ve İşlenmesi </L>ulaşabilirsin. </p>
</div>
<div style="display: grid; border-radius: 6px; border: 1px solid #b3bbcb; box-sizing: border-box; padding: 5px 10px; text-align: start; font-size: 13px;">
<span style="font-weight: 600;">Güvenlik Kodu</span>
<span>Aşağıdaki resimde yer alan kodu girebilirsin. </span>
<div style="display: flex; margin-top: 5px;"><I :src="Captcha" alt="Captcha" width="170" height="50"/>
<IB class="reficon" :icon="Refresh" alt="Refresh" width="24" height="24" @click="handleSearch"/>
<In class="input" label="Captcha" placeholder=""/>
</div>
</div>
<B style="font-size: 16px; height: 48px; color: #fff; background: #1c1c1e; border-radius: 6px; font-weight: 700;">Numaranı Doğrula</B>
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
import CB from '../components/atoms/Checkbox.vue'
import I from '../components/atoms/Icon.vue'
import In from '../components/atoms/Input.vue'
import B from '../components/atoms/Button.vue'
import IB from '../components/molecules/IconButton.vue'
import L from '../components/atoms/Link.vue'
import SignUpForm from '../components/molecules/SignUpForm.vue'
import Logo from '../assets/n11_login.svg'
import Lira from '../assets/turklira.png'
import ic from '../assets/hideicon.svg'
import Ga from '../assets/googacc.svg'
import Fa from '../assets/faceacc.svg'
import Aa from '../assets/applacc.svg'
import Captcha from '../assets/captcha.png'
import Refresh from '../assets/refresh.png'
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
.reficon{
    position: absolute;
    right: 659px;
    top: 933px;
}
.icon{
    position: absolute;
    right: 450px;
    top: 553px;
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
.input{
    align-items: center;
    margin-left: 10px;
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