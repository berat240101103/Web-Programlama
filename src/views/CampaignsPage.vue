<template>
<div style="display: grid; gap: 16px; background-color: rgb(241, 238, 231); justify-content: center;">
<div style="display: flex; gap: 16px; width:382.667; height:38">
    <div class="box">
    <IB class="button" :icon="img1" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Zamanın Ötesinde Akıllı Ürünler</h4>30 Kasım Son</span>
    </div>
    <div class="box" style="display: inline-block; max-width:382.667;">
    <IB class="button" :icon="img2" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Asus Ürünleri Kaçırma</h4>30 Kasım Son</span>
    </div>    
    <div class="box">
    <IB class="button" :icon="img3" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>%60'a Varan Sepette İndirim</h4>30 Kasım Son</span>
    </div></div>
<div style="display: flex; gap: 16px; width:382.667; height:38">
    <div class="box">
    <IB class="button" :icon="img4" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Ürünleri Kaçırma</h4>30 Kasım Son</span>
    </div>
    <div class="box">
    <IB class="button" :icon="img5" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Peşin Fiyatına 9 Taksit</h4>30 Kasım Son</span>
    </div>    
    <div class="box">
    <IB class="button" :icon="img6" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>%40'a Varan İndirim</h4>30 Kasım Son</span>
    </div></div>
<div style="display: flex; gap: 16px; width:382.667; height:38">
    <div class="box">
    <IB class="button" :icon="img7" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Peşin Fiyatına 9 Taksit</h4>30 Kasım Son</span>
    </div>
    <div class="box">
    <IB class="button" :icon="img8" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Ürünleri Kaçırma</h4>30 Kasım Son</span>
    </div>    
    <div class="box">
    <IB class="button" :icon="img9" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Ürünleri Kaçırma</h4>30 Kasım Son</span>
    </div></div>
<div style="display: flex; gap: 16px; width:382.667; height:38">
    <div class="box">
    <IB class="button" :icon="img10" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>%30 Sepette İndirim</h4>30 Kasım Son</span>
    </div>
    <div class="box">
    <IB class="button" :icon="img11" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>%15 Sepette İndirim</h4>30 Kasım Son</span>
    </div>    
    <div class="box">
    <IB class="button" :icon="img12" :width="382.667" :height="143" @click="handleSearch"/>
    <span class="span"><h4>Ürünleri Kaçırma</h4>30 Kasım Son</span>
    </div></div>
</div>
</template>


<script setup>
import IB from '../components/molecules/IconButton.vue' 
import img1 from '../assets/cam1.avif'
import img2 from '../assets/cam2.avif'
import img3 from '../assets/cam3.avif'
import img4 from '../assets/cam4.avif'
import img5 from '../assets/cam5.avif'
import img6 from '../assets/cam6.avif'
import img7 from '../assets/cam7.avif'
import img8 from '../assets/cam8.jpg'
import img9 from '../assets/cam9.avif'
import img10 from '../assets/cam10.avif'
import img11 from '../assets/cam11.avif'
import img12 from '../assets/cam12.avif'
</script>

<style scoped>
.button{
    display: flex;
    align-items: center;
}
.box{
    border-radius: 8px;
    overflow: hidden;
    background-color: #1c1c1e;
    display: inline-block;
    max-width: 382.667px;
    height: 181px ;
}
.box h4{
    display: inline;
    text-align: left;
    font-size: 14px;
    font-weight: 600;
}
.span{
    height: 38px;
    margin-bottom: 10px;
    color: #fff;
    font-family: "Open Sans", sans-serif;
    font-size: 13px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 12px 0 16px;
    line-height: 38px;
}
</style>