<script setup>
import { ref, onMounted } from 'vue';
import gsap from 'gsap';

const servicesRef = ref(null)

const services = ref([
    {
        id: 1,
        title: 'Web Design',
        description: 'Clean, responsive website layouts that make your brand easy to recognize and your content easy to explore.'
    },
    {
        id: 2,
        title: 'Graphic Design',
        description: 'Thoughtful visuals and digital assets that communicate your message and strengthen your brand identity.'
    },
    {
        id: 3,
        title: 'Web Development',
        description: 'Responsive, interactive websites built with modern front-end tools and a focus on usability.'
    },
    {
        id: 4,
        title: 'Custom Software',
        description: 'Purpose-built software that simplifies tasks and solves specific business or project needs.'
    },
    {
        id: 5,
        title: 'UI/UX Design',
        description: 'Intuitive interfaces and clear user flows that make digital products simple and enjoyable to use.'
    }
])
onMounted(() => {
    gsap.fromTo(servicesRef.value.children, {
        opacity: 0,
        y: 30
    }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    })
})

</script>


<template>
    <section ref="parasec">
        <div class="w-full flex items-center justify-center flex-col mt-10">
            <div
                class="mx-auto max-w-5xl w-full py-3 2xl:px-3 px-1 flex items-center justify-between border-b border-white/10 light:border-black/10 transition-colors duration-500">
                <router-link to="/hero"
                    class="flex items-center justify-center gap-1 text-[12px] font-normal font-mono text-white/70 light:text-black/70">BACK
                    TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">04 / SERVICES</span>
            </div>
            <div
                ref="servicesRef"
                class="mx-auto max-w-5xl w-full py-5 2xl:px-3 px-1 grid sm:grid-cols-2 gap-3">
                <article v-for="service in services" :key="service.id"
                    class="flex min-h-36 items-start gap-4 rounded-lg border border-white/10 bg-[#0d0d0d] p-4 light:border-black/10 light:bg-white">
                    <span class="font-mono text-xs text-white/35 light:text-black/35">
                        {{ String(service.id).padStart(2, '0') }}
                    </span>
                    <div>
                        <h1 class="font-Poppins text-sm font-medium text-white/80 light:text-black/80">
                            {{ service.title }}
                        </h1>
                        <p class="mt-2 font-Poppins text-sm leading-7 text-white/55 light:text-black/60">
                            {{ service.description }}
                        </p>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>