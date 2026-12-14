<script setup>
import { nextTick, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Sidebar from '../../components/Sidebar.vue';
import Header from '../../components/header.vue';
import Footer from '../../components/Footer.vue'

const isSidebarOpen = ref(false)
const isScrolled = ref(false)
const pageScroller = ref(null)
const route = useRoute()

const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
}

const handlePageScroll = (event) => {
    isScrolled.value = event.target.scrollTop > 50
}

watch(() => route.fullPath, async () => {
    await nextTick()
    if (pageScroller.value) {
        pageScroller.value.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        isScrolled.value = false
    }
})
</script>

<template>
    <Header :is-sidebar-open="isSidebarOpen" :is-scrolled="isScrolled" @toggle-sidebar="toggleSidebar" />
    <section class="flex w-full h-screen light:bg-white/95 bg-black/94">
        <div class="2xl:pr-0 2xl:p-4 ">
            <Sidebar :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />
        </div>
        <div ref="pageScroller" class="flex-1 h-full overflow-y-auto p-4 pt-10 lg:pt-4" @scroll="handlePageScroll">
            <router-view />
            <Footer class="font-mono" />
        </div>
    </section>
</template>