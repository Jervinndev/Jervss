<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Menu, X } from '@lucide/vue';

const emit = defineEmits(['toggle-sidebar']);

const props = defineProps({
    isSidebarOpen: {
        type: Boolean,
        required: true
    }
})

const isScrolled = ref(false);

const handleScroll = () => {
    isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
    handleScroll(); // Para ma-check agad kahit nag-refresh sa gitna ng page
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
    <!-- Note: Ang 'sm:hidden' ay tinatago na ito mula 640px pataas, kaya hindi na kailangan ang md:hidden at 2xl:hidden -->
    <section class="flex w-full sm:hidden">
        <!-- 2. Ilipat ang :class sa <header> na naka-fixed -->
        <header class="fixed top-0 left-0 z-100 w-full light:bg-white/90 bg-black/90 backdrop-blur-2xl px-6 py-4"
            :class="isScrolled ? 'border-b light:border-black/10 border-white/10' : 'border-b border-transparent'">
            <div class="flex items-center justify-between">
                <h1 class="text-lg font-bold font-mono light:text-black text-white">JV</h1>
                <button type="button" @click="emit('toggle-sidebar')"
                    :aria-label="props.isSidebarOpen ? 'Close menu' : 'Open menu'" :aria-expanded="props.isSidebarOpen"
                    class="rounded-md p-1 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white light:text-black light:hover:bg-black/5 light:focus-visible:outline-black">
                    <X v-if="props.isSidebarOpen" :size="18" />
                    <Menu v-else :size="18" />
                </button>
            </div>
        </header>
    </section>
</template>
