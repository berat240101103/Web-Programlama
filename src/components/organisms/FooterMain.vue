<template>
<footer style="border-top:1px solid #eee; padding:20px 20px 0 20px; margin-top:30px;">
<div class="icons">
    <div class="iconitem">
    <I :src="icon1" :alt="icon" :width="64" :height="64"></I>
    <span>Her Alışverişte <br> Kupon Fırsatları</span>
    </div>
    <div class="iconitem">
    <I :src="icon2" :alt="icon" :width="64" :height="64"></I>
    <span>Her Gün Yeni <br> Ürünler ve Fırsatlar</span>
    </div>
    <div class="iconitem">
    <I :src="icon3" :alt="icon" :width="64" :height="64"></I>
    <span>Herkese Uygun <br> Ödeme Yöntemleri</span>
    </div>
    <div class="iconitem">
    <I :src="icon4" :alt="icon" :width="64" :height="64"></I>
    <span>İade</span>
    </div>
</div>
<nav style="display: flex;">
    <div>
    <h4>n11</h4>
    <LL
  :items="[
    { label: 'Marka Koruma Merkezi', href: '' },
    { label: 'Markalar', href: '' },
    { label: 'İletişim', href: '' }]"/>
    </div>
    <div>
    <h4>Müşteriler</h4>
    <LL
  :items="[
    { label: 'Üye Ol', href: '' },
    { label: 'Yeni Üye Rehberi', href: '' },
    { label: 'Yardım', href: '' },
    { label: 'Ödeme Seçenekleri', href: '' },
    { label: 'İptal & İade', href: '' },
    { label: 'İşlem Rehberi', href: '' },
    { label: 'Kullanıcı Güvenliği', href: '' },
    { label: 'Ürün Güvenliği', href: '' },
    { label: 'Site Haritası', href: '' },
    { label: 'Kupon Kullanım Rehberi', href: '' },
    { label: 'Ürün Rozetleri Rehberi', href: '' },
    { label: 'n11 Influencer Programı', href: '' }]"/>
    </div>
    <div>
    <h4>Popüler Sayfalar</h4>
    <LL
  :items="[
    { label: 'Bluetooth Kulaklık', href: '' },
    { label: 'Altın', href: '' },
    { label: 'Akıllı Saat', href: '' },
    { label: 'iPhone 14', href: '' },
    { label: 'Cep Telefonu', href: '' },
    { label: 'Erkek Sweatshirt', href: '' },
    { label: 'Airpods Kulaklık', href: '' },
    { label: 'Kız Çocuk Bot', href: '' },
    { label: 'Apple Watch', href: '' },
    { label: 'Playstation 5', href: '' },
    { label: 'Robot Süpürge', href: '' }]"/>
    </div>
    <div>
    <h4>Öne Çıkan Sayfalar</h4>
    <LL
  :items="[
    { label: 'Kadın Bot', href: '' },
    { label: 'Dyson Hava Temizleyici', href: '' },
    { label: 'Erkek Mont', href: '' },
    { label: 'iPhone 16', href: '' },
    { label: 'Elektrikli Isıtıcı', href: '' },
    { label: 'Kadın Mont', href: '' },
    { label: 'Laptop', href: '' },
    { label: 'Yılbaşı Süsleri', href: '' },
    { label: 'Apple Watch 9', href: '' },
    { label: 'Kahve Makinesi', href: '' },
    { label: 'iPhone 15', href: '' }]"/>
    </div>
    <div style="display:grid; border-radius: 8px; border: solid 4px #ededed; width: 222px; padding: 25px;">
    <h4 style="font-size: 20px;">Mağazalar</h4>
    <B style="font-size: 14px; color: #1c1c1e; border: solid 1px #1c1c1e; background-color: #fff; padding: 12px 0; font-weight: 700;">Mağaza Girişi</B>
    <B style="font-size: 14px; margin-bottom: 20px; color: #fff; background-color: #1c1c1e; padding: 12px 0; margin-top: 12px; font-weight: 700;">Ücretsiz Mağaza Aç</B>
    <LL
  :items="[
    { label: 'Mağaza Girişi', href: '' },
    { label: 'Mağaza Puanı Hesaplaması', href: '' },
    { label: 'Mağaza Yardım Merkezi', href: '' },
    { label: 'Yeni Mağaza Rehberi', href: '' },
    { label: 'Kargo Rehberi', href: '' }]"/>
    </div>
</nav>
<div style="display: flex; justify-content: space-between; align-items: end; padding-top: 30px; border-top: 1px solid #ededed;">
  <div>
    <h4>n11 uygulamasını ücretsiz indir mobile <br>özel avantajlardan yararlan!</h4>
    <IB :icon="Appstore" :alt="Appstore" :width="153" :height="40" @click="handleSearch"/>
    <IB :icon="Googleplay" :alt="Googleplay" :width="135" :height="40" @click="handleSearch"/>
    <IB :icon="Appgallery" :alt="Appgallery" :width="133" :height="40" @click="handleSearch"/>
  </div>
  <div>
    <h4>Bizi Takip Et</h4>
    <div style=" display: flex; gap: 25px ;">
    <IB :icon="Facebook" :alt="Facebook" :width="40" :height="40" @click="handleSearch"/>
    <IB :icon="Twitter" :alt="Twitter" :width="40" :height="40" @click="handleSearch"/>
    <IB :icon="Instagram" :alt="Instagram" :width="40" :height="40" @click="handleSearch"/>
    <IB :icon="Youtube" :alt="Youtube" :width="40" :height="40" @click="handleSearch"/>
    <IB :icon="Pinterest" :alt="Pinterest" :width="40" :height="40" @click="handleSearch"/>
  </div>
  </div>
  <div>
    <h4>Bloga Göz At</h4>
    <IB :icon="Blog11" :alt="Blog11" :width="80" :height="47" @click="handleSearch"/>
  </div>
  <div style="display: flex; align-items: center; gap: 10px; margin-right: 30px;">
  <IB :icon="Qr" :alt="Qr" :width="100" :height="120" @click="handleSearch"/>
  <IB :icon="Trgo" :alt="Trgo" :width="70" :height="70" @click="handleSearch"/>
  </div>
</div>
<div style="border-top: 1px solid #ededed; margin-top: 25px;">
<div style="display: inline-block; vertical-align: top; ">
<span style="color: #505050; font-size: 12px;">© Telif Hakkı 2012-2025 n11</span>
<div style="display: flex;">
<L href="" class="Bottom">Müşteri Kişisel Verilerinin İşlenmesine İlişkin Aydınlatma Metni</L>
<L href="" class="Bottom">Kullanım Koşullarımız</L>
<L href="" class="Bottom">Çerez Ayarları</L>
</div>
</div>
<div style="display: inline-flex;">
    <I :src="Banksicon" alt="Banka" :width="415" height="100%" style="margin-left: 150px;"></I>
</div>
</div>
</footer>
</template>


<script setup>
import I from '../atoms/Icon.vue'
import L from '../atoms/Link.vue'
import B from '../atoms/Button.vue'
import IB from '../molecules/IconButton.vue'
import LL from '../molecules/LinkList.vue'
import Banksicon from "../../assets/banklogo.png"
import icon1 from "../../assets/kupon.svg"
import icon2 from "../../assets/yildiz.svg"
import icon3 from "../../assets/kredikarti.svg"
import icon4 from "../../assets/iade.svg"
import Qr from "../../assets/qr.png"
import Trgo from "../../assets/trgo.png"
import Blog11 from "../../assets/blog11.svg"
import Facebook from "../../assets/facebook.svg"
import Twitter from "../../assets/twitter.svg"
import Instagram from "../../assets/instagram.svg"
import Youtube from "../../assets/youtube.svg"
import Pinterest from "../../assets/pinterest.svg"
import Appstore from "../../assets/appstore.svg"
import Googleplay from "../../assets/googleplay.png"
import Appgallery from "../../assets/appgallery.svg"
</script>

<style scoped>
.icons{
    display: flex;
    padding: 24px 0;
    margin-bottom: 40px;
    line-height: 1.5;
    font-size: 16px;
    font-weight: 600;
}
.iconitem{
    display:flex;
    align-items: center;
    gap: 15px;
    margin-left: 75px;
}
nav div {
    width: 198px;
    font-size: 14px;
    margin-right:30px;
    margin-bottom: 15px;
}
nav ::v-deep(a) {
    text-decoration-line: none;
    color: #1f1f1f;
}
.Bottom{
    text-decoration-line: none;
    font-size: 12px;
    margin-right: 10px;
    padding-right: 10px;
    border-right: 1px solid #ebebeb;
}
</style>