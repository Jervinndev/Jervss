<script setup>
import { ref } from 'vue';
import Sidebar from '../../components/Sidebar.vue';
import Header from '../../components/header.vue';
import Footer from '../../components/Footer.vue'

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<template>
    <Header :is-sidebar-open="isSidebarOpen" @toggle-sidebar="toggleSidebar" />
    <section class="flex w-full h-screen light:bg-white/93 bg-black/94">
        <div class="2xl:pr-0 2xl:p-4 ">
            <Sidebar :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />
        </div>
        <div class="flex-1 h-full overflow-y-auto p-4">
            <router-view />
            <Footer class="font-mono" />
        </div>
    </section>
</template>