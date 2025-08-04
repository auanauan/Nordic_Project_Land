<script setup lang="ts">
defineProps({
  isOpen: Boolean
});
const emit = defineEmits(['closeSidebar']);
</script>

<template>
  <div :class="['sidebar', { 'sidebar--open': isOpen }]">
    <div class="sidebar-close">
      <button class="sidebar-close-btn" @click="emit('closeSidebar')" >
        <span class="iconify" data-icon="mdi:close" style="font-size: 32px" />
        Close
      </button>
    </div>
    <nav class="sidebar-menu">
      <ul>
        <li><router-link to="/" @click="emit('closeSidebar')">HomePage</router-link></li>
        <li><router-link to="/products" @click="emit('closeSidebar')">All Products</router-link></li>
        <li><router-link to="/about" @click="emit('closeSidebar')">About</router-link></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  </div>
  <div v-if="isOpen" class="sidebar-backdrop" @click="emit('closeSidebar')" />
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 385px;
  height: 100vh;
  background-color: #fff;
  box-shadow: 0px -8px 32px -8px rgba(160, 167, 200, 0.24);
  transform: translateX(-100%);
  transition: transform 0.3s ease-in-out;
  z-index: 9999;
}

.sidebar--open {
  transform: translateX(0);
}

.sidebar-close-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  background: none;
  border: none;
  padding: 10px 32px;
  width: 100%;
  height: 80px;
  justify-content: flex-start;
}

.sidebar-menu {
  padding: 0 16px;
}

.sidebar-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-menu li {
  margin-bottom: 16px;
}

.sidebar-menu a {
  text-decoration: none;
  color: #333;
  font-size: 16px;
}

.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9998;
}
</style>
