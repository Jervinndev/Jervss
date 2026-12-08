<script setup>
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import { Globe, Gamepad2, Component, Code, ExternalLink, Handshake } from '@lucide/vue';
import designerImg from '/src/assets/Markdesigner.png'
import gamerImg from '/src/assets/Markgamerss.png'
import developerImg from '/src/assets/Marksss.png'
import educationCollegeImg from '/src/assets/307123781_466656242172756_4601884538598477164_n.jpg'
import educationHighSchoolImg from '/src/assets/438305239_920154059908628_3853073436611594463_n.jpg'
import educationElementaryImg from '/src/assets/515436782_1146882127460603_1661407609528652170_n.jpg'
import { Icon } from '@iconify/vue';
import Footer from '../../components/Footer.vue'
import { selectedProjects } from '../../data/projects.js'
import { forhero } from '../../data/skills.js'

const parasec = ref(null)
const parathir = ref(null)
const active = ref('Designer')
const proj = ref([])

const stats = [
    { value: '2+', label: 'Years learning & building' },
    { value: '10+', label: 'Projects completed' },
    { value: '10', label: 'Tools & technologies' },
    { value: '100%', label: 'Attention to detail' },
]

const education = [
    { id: 1, img: educationCollegeImg, school: 'University of Rizal System', loc: 'Calumpang, Binangonan, Rizal', year: '2024-2026' },
    { id: 2, img: educationHighSchoolImg, school: 'Binangonan Catholic College', loc: 'Janosa, Binangonan, Rizal', year: '2024-2026' },
    { id: 3, img: educationElementaryImg, school: 'Kaytome Gulod Elementary School', loc: 'Kaytome, Binangonan, Rizal', year: '2024-2026' }
]

const highlights = [
    { number: '01', title: 'Thoughtful design', description: 'Clear layouts and considered details make every screen feel easy to use.' },
    { number: '02', title: 'Front-end craft', description: 'Responsive, interactive experiences built with modern front-end tools.' },
    { number: '03', title: 'Always learning', description: 'Each project is a chance to improve, experiment, and build with more care.' },
]

const tabs = [
    { icon: Gamepad2, label: 'Gamer', img: gamerImg },
    { icon: Component, label: 'Designer', img: designerImg },
    { icon: Code, label: 'Developer', img: developerImg },
]

const handleImageHover = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const position = (event.clientX - rect.left) / rect.width

    if (position < 0.33) {
        active.value = 'Gamer'
    } else if (position < 0.66) {
        active.value = 'Designer'
    } else {
        active.value = 'Developer'
    }
}

const resetImage = () => {
    active.value = 'Designer'
}

// const stats = [
//     { value: "2+", label: "Years learning & building" },
//     { value: "10+", label: "Projects completed" },
//     { value: "7", label: "Tools & technologies" },
//     { value: "100%", label: "Dedication to detail" },
// ];

onMounted(() => {
    gsap.set(proj.value, {
        opacity: 0,
        y: 30
    })

    gsap.to(proj.value, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    })
})

onMounted(() => {
    const sectionTargets = [parasec.value, parathir.value].filter(Boolean)

    gsap.set(sectionTargets, {
        opacity: 0,
        y: 30
    })

    gsap.to(sectionTargets, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.2,
        ease: 'power3.out'
    })
})

</script>

<template>
    <!-- Hero -->
    <section class="w-full px-3 mt-10 transition-colors duration-500">
        <main class="mx-auto max-w-5xl w-full pt-2">
            <div class="flex items-center justify-between">
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">01 / HOME</span>
                <a href="/MarkJervinVillonesResume.pdf" download="MarkJervinVillonesResume.pdf" target="_blank"
                    rel="noopener"
                    class="rounded-full border border-gray-300/10 light:border-black/10 px-3 py-1.5 text-xs font-mono text-white/55 light:text-black/55">
                    Resume
                </a>
            </div>

            <div class="grid md:grid-cols-[1.2fr_0.8fr] gap-8 md:gap-10 items-center py-4 md:py-10">
                <div class="2xl:order-1 order-2">
                    <p class="text-xs font-mono tracking-widest text-lime-300 light:text-lime-800">GET TO KNOW ME</p>
                    <h1
                        class="mt-4 font-black font-space-mono text-3xl sm:text-4xl md:text-5xl leading-tight text-white light:text-black">
                        Building digital experiences with purpose.
                    </h1>
                    <p
                        class="mt-5 max-w-2xl font-Poppins text-sm md:text-base leading-7 text-white/55 light:text-black/60">
                        Hi! I’m Mark Jervin Villones, a front-end developer who enjoys turning ideas into clean,
                        responsive, and easy-to-use digital experiences.
                    </p>
                    <p
                        class="mt-3 max-w-2xl font-Poppins text-sm md:text-base leading-7 text-white/55 light:text-black/60">
                        I’m always learning by building different projects from web management systems to creative
                        interfaces while improving my UI/UX skills and attention to detail.
                    </p>
                    <div class="mt-6 flex flex-wrap gap-2">
                        <span v-for="skill in ['Front-end development', 'UI/UX', 'Visual design']" :key="skill"
                            class="rounded-full border border-gray-300/10 light:border-black/10 px-3 py-1.5 text-xs font-mono text-white/55 light:text-black/55">
                            {{ skill }}
                        </span>
                    </div>
                </div>

                <div class="relative mx-auto w-full max-w-sm order-1">
                    <div class="absolute -inset-2 rounded-xl border border-gray-300/10 light:border-black/10"></div>
                    <div class="relative overflow-hidden rounded-lg border border-gray-300/10 light:border-black/10 bg-[#0d0d0d] light:bg-white"
                        @mousemove="handleImageHover" @mouseleave="resetImage">
                        <div class="relative aspect-[4/4.2] w-full">
                            <img v-for="tab in tabs" :key="tab.label" :src="tab.img"
                                :alt="`Mark Jervin Villones - ${tab.label}`"
                                class="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700"
                                :class="active === tab.label
                                    ? 'opacity-100 scale-100 grayscale-0'
                                    : 'opacity-0 scale-105 grayscale'" />
                        </div>
                        <div
                            class="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-4 pb-4 pt-12">
                            <div>
                                <p class="font-mono text-sm text-white">Mark Jervin Villones</p>
                                <p class="mt-1 text-xs font-Poppins text-white/60">
                                    {{ active === 'Gamer' ? 'Gamer' : active === 'Designer' ? 'UI/UX Designer' :
                                        'Front-end Developer' }}
                                </p>
                            </div>
                            <span class="text-[11px] font-mono text-white/55 mt-6">RIZAL, PH</span>
                        </div>
                    </div>
                </div>
            </div>

            <section aria-labelledby="approach-title" class="border-t border-gray-300/10 light:border-black/10 py-7">
                <div class="mb-4 flex items-end justify-between gap-4">
                    <div>
                        <p class="text-xs font-mono text-lime-300 light:text-lime-800">WHAT I BRING</p>
                        <h2 id="approach-title"
                            class="mt-1 font-Poppins text-lg font-medium text-white/80 light:text-black/80">
                            My approach
                        </h2>
                    </div>
                    <router-link to="/whatido"
                        class="shrink-0 text-[11px] font-mono text-white/50 hover:text-white light:text-black/50 light:hover:text-black transition-colors">
                        EXPLORE SERVICES ↗
                    </router-link>
                </div>
                <div class="grid md:grid-cols-3 gap-3">
                    <article v-for="item in highlights" :key="item.number"
                        class="rounded-lg border border-gray-300/10 light:border-black/10 bg-black light:bg-white p-4 md:p-5">
                        <p class="font-mono text-xs text-white/35 light:text-black/35">{{ item.number }}</p>
                        <h3 class="mt-4 font-Poppins text-sm font-medium text-white/80 light:text-black/80">
                            {{ item.title }}
                        </h3>
                        <p class="mt-2 font-Poppins text-xs leading-6 text-white/45 light:text-black/55">
                            {{ item.description }}
                        </p>
                    </article>
                </div>
            </section>

            <section aria-label="Portfolio highlights"
                class="grid grid-cols-2 md:grid-cols-4 border-t border-gray-300/10 light:border-black/10 mb-8">
                <div v-for="(stat, index) in stats" :key="stat.label"
                    class="py-4 px-3 md:px-4 border-b md:border-b-0 border-gray-300/10 light:border-black/10"
                    :class="index < stats.length - 1 ? 'md:border-r' : ''">
                    <p class="font-mono text-xl font-bold text-white/80 light:text-black/80">{{ stat.value }}</p>
                    <p class="mt-1 font-Poppins text-[11px] leading-5 text-white/40 light:text-black/50">{{ stat.label
                        }}</p>
                </div>
            </section>
        </main>
    </section>


    <!-- About -->
    <!-- <section ref="headlineRef" id="about" class="bg-black light:bg-white text-white px-2 md:px-6 py-10">
        <div class="max-w-5xl mx-auto w-full">
            <div
                class="mx-auto max-w-5xl w-full py-3 2xl:px-3 px-1 flex items-center justify-between transition-colors duration-500">
                <h1 class="text-sm text-white/50 font-mono light:text-black/60">GET TO KWON ME</h1>
                <router-link to="/about"
                    class="flex items-center justify-center gap-1 text-[12px] font-normal font-mono text-white/70 light:text-black/70">
                    VIEW ALL
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor"
                        class="bi bi-arrow-right" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                    </svg>
                </router-link>
            </div>
            <div class="grid gap-14 items-start">
                <div>
                    <h2
                        class="font-black uppercase leading-[0.95] text-gray-200 light:text-black text-3xl 2xl:text-5xl tracking-tight mb-4">
                        About Me
                    </h2>

                    <p
                        class="text-white/50 2xl:text-lg text-sm light:text-black/60 tracking-wide font-normal leading-7 mb-4">
                        I'm Mark Jervin Anain Villones, a front-end developer based in
                        Binangonan, Rizal. I build clean, responsive, and animated
                        interfaces turning ideas into interactive experiences that feel
                        good to use.
                    </p>
                    <p
                        class="text-white/50 2xl:text-lg text-sm light:text-black/60 tracking-wide font-normal leading-7 mb-4">
                        My focus is on writing maintainable code, thoughtful UI/UX, and
                        bringing designs to life with smooth motion and attention to
                        detail. Still learning, always building.
                    </p>
                </div>

                 Right: stat cards
                <div class="grid grid-cols-2">
                    <div v-for="stat in stats" :key="stat.label"
                        class="bg-black/90 light:bg-white light:border-black/10 p-6 border-l border-b border-gray-300/10">
                        <p class="text-md font-black font-mono text-gray-200 light:text-black">{{ stat.value }}
                        </p>
                        <p class="text-white/60 font-normal font-Poppins light:text-black/40 text-sm mt-1 ">{{
                            stat.label }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section> -->

    <!-- Project -->
    <section class="flex items-center justify-center w-full transition-colors duration-500 px-3 md:px-6">
        <div class="w-full flex items-center justify-center flex-col mt-4">
            <div
                class="mx-auto max-w-5xl w-full mb-5 py-3 2xl:px-0 flex items-center justify-between border-b border-white/10 light:border-black/10 transition-colors duration-500">
                <div>
                    <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                        Curated work
                    </p>
                    <h2 class="mt-1 font-Poppins text-lg font-medium text-white light:text-black">
                        Most selected
                    </h2>
                </div>
                <router-link to="/projects"
                    class="flex items-center gap-1 font-mono text-[11px] text-white/60 transition-colors hover:text-lime-300 light:text-black/60 light:hover:text-lime-800">
                    VIEW ALL
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor"
                        class="bi bi-arrow-right" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                    </svg>
                </router-link>
            </div>
            <div
                class="mx-auto max-w-5xl w-full grid 2xl:grid-cols-3 md:grid-cols-3 grid-cols-1 pt-2 2xl:gap-4 gap-3.5">
                <article ref="proj" v-for="(data, index) in selectedProjects" :key="data.id"
                    class="group border border-white/10 light:border-black/10">
                    <router-link to="/projects"
                        class="relative block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                        :aria-label="`View ${data.title} project details`">
                        <img :src="data.image" :alt="data.alt"
                            class="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.025] grayscale-100 group-hover:grayscale-0">
                        <span
                            class="absolute bottom-2 left-2 bg-black/70 px-2 py-1 font-mono text-[10px] text-white/80">
                            0{{ index + 1 }} / SELECTED
                        </span>
                    </router-link>
                    <div class="pt-4 p-4">
                        <p class="font-mono text-[10px] uppercase tracking-[0.15em] text-lime-300 light:text-lime-800">
                            {{ data.category }}
                        </p>
                        <h2 class="mt-2 font-Poppins text-xl font-medium text-white light:text-black">
                            {{ data.title }}
                        </h2>
                        <p class="mt-2 min-h-[4.5rem] text-sm leading-6 text-white/45 light:text-black/55">
                            {{ data.purpose }}
                        </p>
                        <div class="mt-4 flex items-center gap-4">
                            <router-link to="/projects"
                                class="font-mono text-[11px] text-white/55 transition-colors hover:text-lime-300 light:text-black/55 light:hover:text-lime-800">
                                Project details
                            </router-link>
                            <a v-if="data.visitUrl" :href="data.visitUrl" target="_blank" rel="noopener noreferrer"
                                class="inline-flex items-center gap-1 font-mono text-[11px] text-white/40 transition-colors hover:text-white light:text-black/45 light:hover:text-black">
                                <Globe :size="13" />
                                Live
                            </a>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    </section>

    <section ref="parathir" class="w-full px-3 py-8">
        <main class="mx-auto max-w-5xl w-full mt-2">
            <div class="mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-3 light:border-black/10">
                <div>
                    <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                        05 / Skills · Current toolkit
                    </p>
                    <h2 class="mt-1 font-Poppins text-lg font-medium text-white light:text-black">
                        Skills &amp; tools
                    </h2>
                </div>
                <router-link to="/skills"
                    class="flex items-center justify-center gap-1 text-[12px] font-mono text-white/70 transition-colors hover:text-lime-300 light:text-black/70 light:hover:text-lime-800">VIEW
                    ALL
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor"
                        class="bi bi-arrow-right text-white/70" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                    </svg></router-link>
            </div>
            <div class="grid gap-4 md:grid-cols-2">
                <article v-for="(group, index) in forhero" :key="group.id"
                    class="border border-white/10 p-4 light:border-black/10">
                    <div
                        class="mb-4 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                        <h3 class="font-Poppins text-base font-medium text-white light:text-black">
                            {{ group.title }}
                        </h3>
                        <span class="font-mono text-[10px] text-white/35 light:text-black/40">
                            0{{ index + 1 }} / {{ String(group.skills.length).padStart(2, '0') }}
                        </span>
                    </div>
                    <ul class="grid grid-cols-2 gap-2">
                        <li v-for="skill in group.skills" :key="skill.name"
                            class="flex min-h-12 items-center gap-2 border border-white/5 bg-black px-2.5 py-2 light:border-black/5 light:bg-white">
                            <Icon :icon="skill.icon" class="h-5 w-5 shrink-0 text-lime-300 light:text-lime-800"
                                aria-hidden="true" />
                            <span class="text-xs text-white/70 light:text-black/70">{{ skill.name }}</span>
                        </li>
                    </ul>
                </article>
            </div>
        </main>
    </section>

    <section class="w-full px-3 py-8" aria-labelledby="education-title">
        <main class="mx-auto max-w-5xl w-full">
            <div class="mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-3 light:border-black/10">
                <div>
                    <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                        04 / Academic background
                    </p>
                    <h2 id="education-title" class="mt-1 font-Poppins text-lg font-medium text-white light:text-black">
                        Education
                    </h2>
                </div>
                <router-link to="/education"
                    class="flex items-center justify-center gap-1 text-[12px] font-mono text-white/70 transition-colors hover:text-lime-300 light:text-black/70 light:hover:text-lime-800">
                    VIEW ALL
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor"
                        class="bi bi-arrow-right" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                    </svg>
                </router-link>
            </div>
            <div class="grid gap-3 md:grid-cols-3">
                <article v-for="item in education" :key="item.id"
                    class="flex items-center gap-4 rounded-lg border border-white/10 bg-[#0d0d0d] p-3 light:border-black/10 light:bg-white">
                    <img :src="item.img" :alt="item.school"
                        class="h-12 w-12 shrink-0 rounded-full object-cover grayscale transition duration-300 hover:grayscale-0">
                    <div class="min-w-0">
                        <h3 class="font-Poppins text-sm font-medium text-white/80 light:text-black/80">
                            {{ item.school }}
                        </h3>
                        <p class="mt-1 text-xs text-white/40 light:text-black/50">{{ item.loc }}</p>
                        <p class="mt-1 font-mono text-[10px] text-lime-300 light:text-lime-800">{{ item.year }}</p>
                    </div>
                </article>
            </div>
        </main>
    </section>
</template>
