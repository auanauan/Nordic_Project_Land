<script setup>
import { ref } from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import Sidebar from '../components/Sidebar.vue'
import { useWindowScroll } from '@vueuse/core'

// ดึงตำแหน่ง scroll บนแกน y
const { y } = useWindowScroll()

// กำหนดสถานะของ Sidebar
const isSidebarOpen = ref(false)

// toggleSidebar function ไว้ส่งให้ Header (สามารถใช้งานจริงได้เมื่อคุณมี Sidebar)
const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<template>
  <div>
    <Header :is-scrolled="y > 80" @toggle-sidebar="toggleSidebar" />
    <Sidebar :is-open="isSidebarOpen" @close-sidebar="isSidebarOpen = false" />
    <main>
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
main {
  min-height: calc(100vh - 160px);
}
</style>
