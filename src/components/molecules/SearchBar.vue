<template>
  <div class="searchBox w-full max-w-md">
      <IconButton :icon="File" alt="Search" width="24" height="24" class="icon" @click="handleSearch" />
      <Input class="input pl-12" placeholder="Ürün, kategori, marka ara" maxlength="100" autocomplete="off"/>
  </div>
</template>

<script setup>
import Input from '../atoms/Input.vue'
import IconButton from '../molecules/IconButton.vue'
import File from '../../assets/search_icon.svg'
</script>

<style scoped>
.searchBox{
  position: relative; 
  display: flex;
  background: #fff;
  border: 1px solid #5d3ebc;
  color: #1f1f1f;
  font-size: 15px;
  height: 18px;
  width: 610px;
  padding: 14px 14px 14px 16px;
  border-radius: 24px;
}
.searchBox .icon {
  flex-shrink: 0;            
  margin-right: 8px;         
  transform: translateY(-4px);
}
.searchBox .input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15px;
  height: 100%;
  padding: 0;
  background: transparent;
}
</style>