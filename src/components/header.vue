<script setup>
import { Menu, X } from '@lucide/vue';

const emit = defineEmits(['toggle-sidebar']);

const props = defineProps({
    isSidebarOpen: {
        type: Boolean,
        required: true
    },
    isScrolled: {
        type: Boolean,
        required: true
    },
})
</script>

<template>
    <section class="flex w-full md:flex lg:hidden">
        <header
            class="fixed top-0 left-0 z-100 w-full border-b px-6 py-4 backdrop-blur-2xl light:bg-white/90 bg-[#0e0e0f]"
            :class="props.isScrolled ? 'border-white/10 light:border-black/10' : 'border-transparent'">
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
