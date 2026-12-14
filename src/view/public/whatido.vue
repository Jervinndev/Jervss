<script setup>
import { ref, onMounted } from 'vue';
import { Code2, Layers3, Palette, PanelsTopLeft, Workflow } from '@lucide/vue';
import gsap from 'gsap';

const servicesRef = ref(null);

const services = [
    {
        id: 1,
        title: 'Web Design',
        description: 'Clean, responsive website layouts that make your brand easy to recognize and your content easy to explore.',
        icon: PanelsTopLeft,
        category: 'Digital experience',
    },
    {
        id: 2,
        title: 'Graphic Design',
        description: 'Thoughtful visuals and digital assets that communicate your message and strengthen your brand identity.',
        icon: Palette,
        category: 'Visual identity',
    },
    {
        id: 3,
        title: 'Web Development',
        description: 'Responsive, interactive websites built with modern front-end tools and a focus on usability.',
        icon: Code2,
        category: 'Front-end',
    },
    {
        id: 4,
        title: 'Custom Software',
        description: 'Purpose-built software that simplifies tasks and solves specific business or project needs.',
        icon: Workflow,
        category: 'Custom solutions',
    },
    {
        id: 5,
        title: 'UI/UX Design',
        description: 'Intuitive interfaces and clear user flows that make digital products simple and enjoyable to use.',
        icon: Layers3,
        category: 'Product design',
    },
];

onMounted(() => {
    gsap.fromTo(servicesRef.value.children, {
        opacity: 0,
        y: 30,
    }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
    });
});
</script>

<template>
    <section class="w-full 2xl:px-3 px-3 md:px-10 mt-10 pb-12 transition-colors duration-500">
        <div class="mx-auto max-w-5xl w-full">
            <div class="flex items-center justify-between py-3">
                <router-link to="/hero"
                    class="text-[12px] font-mono text-white/60 hover:text-white light:text-black/60 light:hover:text-black transition-colors">
                    BACK TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">04 / SERVICES</span>
            </div>

            <header class="flex flex-col justify-between gap-6 py-10 md:flex-row md:items-end md:py-14">
                <div class="max-w-2xl">
                    <p class="font-mono text-xs uppercase tracking-[0.22em] text-lime-300 light:text-lime-800">
                        How I can help
                    </p>
                    <h1
                        class="mt-4 font-Poppins text-4xl font-semibold leading-tight tracking-tight text-white light:text-black sm:text-5xl">
                        Services<span class="text-lime-300 light:text-lime-800">.</span>
                    </h1>
                    <p class="mt-4 max-w-xl text-sm leading-7 text-white/50 light:text-black/60">
                        From the first sketch to the finished experience, I help turn ideas into useful digital
                        products.
                    </p>
                </div>
                <p class="font-mono text-[11px] leading-6 text-white/35 light:text-black/40 md:text-right">
                    {{ String(services.length).padStart(2, '0') }} WAYS TO WORK TOGETHER<br>
                    DESIGN / BUILD / REFINE
                </p>
            </header>

            <section aria-labelledby="services-title">
                <div class="mb-5 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                    <div>
                        <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                            What I can help with
                        </p>
                        <h2 id="services-title"
                            class="mt-1 font-Poppins text-2xl font-semibold text-white light:text-black">
                            Selected services
                        </h2>
                    </div>
                    <span class="font-mono text-[10px] text-white/35 light:text-black/40">
                        01—{{ String(services.length).padStart(2, '0') }}
                    </span>
                </div>

                <div ref="servicesRef" class="grid gap-x-6 gap-y-4 md:grid-cols-2">
                    <article v-for="service in services" :key="service.id"
                        class="group border border-white/10 p-5 transition-colors hover:border-lime-300/40 light:border-black/10 light:hover:border-lime-800/40">
                        <div class="flex items-start justify-between gap-4">
                            <span class="font-mono text-xs text-white/35 light:text-black/40">
                                {{ String(service.id).padStart(2, '0') }}
                            </span>
                            <component :is="service.icon"
                                class="h-5 w-5 text-lime-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 light:text-lime-800"
                                aria-hidden="true" />
                        </div>
                        <p
                            class="mt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-lime-300 light:text-lime-800">
                            {{ service.category }}
                        </p>
                        <h3 class="mt-2 font-Poppins text-xl font-medium text-white light:text-black">
                            {{ service.title }}
                        </h3>
                        <p class="mt-2 max-w-lg text-sm leading-6 text-white/45 light:text-black/55">
                            {{ service.description }}
                        </p>
                    </article>
                </div>
            </section>
        </div>
    </section>
</template>
