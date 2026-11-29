<script setup>
import { ref, onMounted } from 'vue';
import { Globe, Code2, ExternalLink, X } from '@lucide/vue';
import gsap from 'gsap';
import img1 from '/src/assets/logo - Copy - Copy.png'
import img2 from '/src/assets/628313668_1630552038265675_735309556789731096_n.jpg'
import img3 from '/src/assets/494642475_122133077852783934_881460682553165933_n.jpg'
import islanderProject from '/src/assets/Screenshot 2026-05-01 201959.png'
import sarahKeykProject from '/src/assets/Screenshot 2026-05-18 191618.png'
import beginHubProject from '/src/assets/Screenshot 2026-06-10 220301.png'
import botikaProject from '/src/assets/Screenshot 2026-07-05 181319.png'
import botechkaProject from '/src/assets/screencapture-botechka-vercel-app-2026-11-26-13_48_33.png'

const proj = ref(null)
const selectedProject = ref(null)

const projectDetails = {
    beginhub: {
        title: 'BeginHub',
        purpose: 'An online certification platform for beginners to build knowledge and showcase their skills.',
        visitUrl: 'https://beginhub.vercel.app',
        sourceUrl: 'https://github.com/Jervinndev/beginhub',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Plan the certification flow and the information learners need to see.',
            'Create an array of objects for the courses, lessons, and certification details.',
            'Build the platform screens and connect each section to its content.',
            'Check the layout on mobile and desktop, then publish the finished site.',
        ],
    },
    islander: {
        title: 'Halamanerong Islander',
        purpose: 'A digital platform that presents artisanal plant collections and helps grow the brand online.',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Organize the plant collection and decide how visitors will browse it.',
            'Create reusable content objects for the plant details and categories.',
            'Design the collection pages around the brand and its products.',
            'Test the browsing experience on different screen sizes and publish.',
        ],
    },
    botika: {
        title: 'Botechka',
        purpose: 'A web experience for presenting the Botikangwapo brand and its products.',
        visitUrl: 'https://botechka.vercel.app',
        sourceUrl: 'https://github.com/Jervinndev/BTKCARS',
        techStack: ['HTML', 'Tailwind CSS', 'JavaScript', 'Vue', 'vite', 'supabase'],
        steps: [
            'Outline the brand information and the main content visitors need.',
            'Create an array of objects to organize the product and page content.',
            'Build the pages and style them to match the brand identity.',
            'Review the site on mobile and desktop before deployment.',
        ],
    },
    'sarah-keyk': {
        title: 'Sarah Keyk',
        purpose: 'A digital marketing showcase designed to improve brand visibility and engagement.',
        visitUrl: 'https://botikangwapo.github.io/SarahKeyk',
        sourceUrl: 'https://github.com/Jervinndev/SarahKeyk',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Identify the brand message and the content to highlight.',
            'Arrange the page sections and marketing content in a clear order.',
            'Build a visual layout that makes the brand and its offerings easy to explore.',
            'Check responsive behavior and publish the finished showcase.',
        ],
    },
    botechka: {
        title: 'BoteChka',
        purpose: 'A web project for presenting the BoteChka brand and its online experience.',
        visitUrl: 'https://botechka.vercel.app',
        sourceUrl: 'https://github.com/Jervinndev/botechka',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        steps: [
            'Define the project content and the key experience for visitors.',
            'Create reusable objects for the content that appears across the page.',
            'Build and style the page to present the brand clearly.',
            'Test the final layout on different screen sizes and deploy it.',
        ],
    },
}

const project = ref([
    {
        id: 1,
        title: "Web App",
        img: img1,
        sub: "Herb And Angel",
        par: "Online certification platform for beginners students and to showcase your knwolegde and soft skills.",
        year: "2025",
        view: Globe,
        link: "https://beginhub.vercel.app",
        svgs: 'move-up-right.svg'
    },
    {
        id: 2,
        title: "Web App",
        img: img2,
        sub: "SarahKeyk",
        par: "A digital marketing showcase designed to boost brand visibility and engagement through a visually appealing online.",
        year: "2025",
        view: Globe,
        link: "https://botikangwapo.github.io/SarahKeyk",
        svgs: 'move-up-right.svg'
    },
    {
        id: 3,
        title: "Web App",
        img: img3,
        sub: "Halamanerong Islander",
        par: "An immersive digital platform designed to highlight artisanal plant collections, optimized for brand growth.",
        year: "2025",
        view: Globe,
        link: "#",
        svgs: 'move-up-right.svg'
    }
])

const projectGallery = [
    [
        { id: 'beginhub', projectId: 'beginhub', src: beginHubProject, alt: 'BeginHub project screenshot' },
        { id: 'islander', projectId: 'islander', src: islanderProject, alt: 'Halamanerong Islander project screenshot' },
        { id: 'botika', projectId: 'botika', src: botikaProject, alt: 'Botikangwapo project screenshot' },
    ],
    [
        { id: 'sarah-keyk', projectId: 'sarah-keyk', src: sarahKeykProject, alt: 'Sarah Keyk project screenshot' },
        { id: 'botechka', projectId: 'botechka', src: botechkaProject, alt: 'BoteChka project screenshot' },
        { id: 'beginhub-2', projectId: 'beginhub', src: beginHubProject, alt: 'BeginHub project screenshot' },
    ],
    [
        { id: 'botika-2', projectId: 'botika', src: botikaProject, alt: 'Botikangwapo project screenshot' },
        { id: 'islander-2', projectId: 'islander', src: islanderProject, alt: 'Halamanerong Islander project screenshot' },
        { id: 'sarah-keyk-2', projectId: 'sarah-keyk', src: sarahKeykProject, alt: 'Sarah Keyk project screenshot' },
    ],
]

const openProjectModal = (image) => {
    selectedProject.value = {
        ...projectDetails[image.projectId],
        image: image.src,
        alt: image.alt,
    }
}

const closeProjectModal = () => {
    selectedProject.value = null
}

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
</script>

<template>
    <section class="w-full px-1 mt-10 transition-colors duration-500">
        <div class="mx-auto max-w-5xl w-full">
            <div class="flex items-center justify-between border-b border-gray-300/10 light:border-black/10 py-3">
                <router-link to="/hero"
                    class="text-[12px] font-mono text-white/60 hover:text-white light:text-black/60 light:hover:text-black transition-colors">
                    BACK TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">03 / PROJECT</span>
            </div>

            <div class="grid md:grid-cols-3 grid-cols-1 pt-5 gap-3.5 md:gap-4">
                <div ref="proj" v-for="pro in project" :key="pro.id">
                    <div
                        class="p-5 md:p-6 grid grid-cols-1 gap-2.5 text-slate-100 light:text-gray-800 bg-black border border-gray-300/10 light:bg-white light:border-black/10 transition-colors duration-500 rounded-xl h-full shadow-2xl shadow-black/60 light:shadow-gray-300/40 hover:-translate-y-1 transition-all duration-300">
                        <div class="flex items-start justify-start gap-4">
                            <img :src="pro.img" alt="" class="h-15 w-15 object-cover rounded-xl">
                            <div>
                                <h2 class="font-bold font-mono text-white/70 light:text-black/70">{{ pro.sub }}</h2>
                                <h1 class="text-xs font-Poppins text-white/30 light:text-black/50">{{ pro.title }}</h1>
                            </div>
                        </div>
                        <p class="text-sm font-space-mono leading-7 text-white/50 light:text-black/60 mt-5">{{ pro.par
                        }}</p>
                        <hr class="border-gray-200/10 light:border-gray-200/90">

                        <div
                            class="flex items-center justify-between gap-4 light:border-gray-200/50 transition-colors duration-500">
                            <a :href="pro.link" target="_blank"
                                class="text-xs light:hover:text-white/80 hover:text-black/80 transition-colors flex items-center gap-1 bg-black text-black light:bg-white light:text-white p-2 rounded-2xl border border-gray-200/10 light:border-gray-200/90">
                                <component :is="pro.view" class="w-5 h-5 light:text-black text-white" />
                            </a>
                            <p class="text-xs font-space-mono text-white/30 light:text-slate-950/40">{{ pro.year }} </p>
                        </div>
                    </div>
                </div>
            </div>

            <section aria-labelledby="gallery-title"
                class="mt-8 border-t border-gray-300/10 light:border-black/10 pt-6 pb-8">
                <div class="mb-4 flex items-end justify-between gap-4">
                    <div>
                        <p class="text-xs font-mono text-white/40 light:text-black/40">PROJECT ARCHIVE</p>
                        <h2 id="gallery-title"
                            class="mt-1 font-Poppins text-lg font-medium text-white/80 light:text-black/80">
                            Selected screens
                        </h2>
                    </div>
                    <span class="text-[11px] font-mono text-white/35 light:text-black/40">A CLOSER LOOK</span>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-3">
                    <div v-for="(column, columnIndex) in projectGallery" :key="columnIndex"
                        class="flex flex-col gap-2.5 md:gap-3">
                        <button v-for="image in column" :key="image.id" type="button"
                            class="group relative w-full overflow-hidden rounded-lg border border-gray-300/10 text-left light:border-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            :aria-label="`View ${projectDetails[image.projectId].title} project details`"
                            @click="openProjectModal(image)">
                            <img :src="image.src" :alt="image.alt"
                                class="w-full aspect-[4/3] object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0">
                            <span
                                class="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 text-xs font-mono text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                                VIEW PROJECT DETAILS
                            </span>
                        </button>
                    </div>
                </div>
            </section>

            <div v-if="selectedProject"
                class="fixed inset-0 z-[100] flex items-center justify-center light:bg-white/80 bg-black/80 p-4 backdrop-blur-sm"
                role="presentation" @click.self="closeProjectModal" @keydown.esc.window="closeProjectModal">
                <section
                    class="relative grid max-h-[60vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-2xl border border-gray-300/10 bg-[#0d0d0d] text-white light:border-black/10 light:bg-white light:text-black md:grid-cols-2"
                    role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
                    <img :src="selectedProject.image" :alt="selectedProject.alt"
                        class="aspect-[4/3] w-full object-cover md:aspect-auto md:h-full md:min-h-[36rem]">
                    <div class="relative p-6 md:p-8">
                        <button type="button"
                            class="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xl text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white light:border-black/15 light:text-black/60 light:hover:bg-black/5 light:hover:text-black light:focus-visible:outline-black"
                            aria-label="Close project details" @click="closeProjectModal">
                            <X size="16" />
                        </button>
                        <p class="pr-12 text-xs font-mono tracking-wider text-white/40 light:text-black/40">PROJECT
                            DETAILS</p>
                        <h2 id="project-modal-title"
                            class="mt-2 pr-12 font-Poppins text-2xl font-semibold text-white light:text-black">
                            {{ selectedProject.title }}
                        </h2>

                        <div class="mt-6">
                            <h3 class="text-xs font-mono uppercase tracking-wider text-white/40 light:text-black/40">
                                Purpose</h3>
                            <p class="mt-2 text-sm leading-6 text-white/70 light:text-black/70">
                                {{ selectedProject.purpose }}
                            </p>
                        </div>

                        <div class="mt-6">
                            <h3 class="text-xs font-mono uppercase tracking-wider text-white/40 light:text-black/40">
                                Tech stack</h3>
                            <div class="mt-3 flex flex-wrap gap-2">
                                <span v-for="stack in selectedProject.techStack" :key="stack"
                                    class="rounded-full border border-gray-300/10 bg-white/5 px-3 py-1 text-xs text-white/70 light:border-black/10 light:bg-black/5 light:text-black/70">
                                    {{ stack }}
                                </span>
                            </div>
                        </div>

                        <div class="mt-6">
                            <h3 class="text-xs font-mono uppercase tracking-wider text-white/40 light:text-black/40">
                                Build process</h3>
                            <ol class="mt-3 space-y-3">
                                <li v-for="(step, index) in selectedProject.steps" :key="step"
                                    class="flex gap-3 text-sm leading-6 text-white/70 light:text-black/70">
                                    <span class="shrink-0 font-mono text-white/35 light:text-black/40">
                                        {{ String(index + 1).padStart(2, '0') }}
                                    </span>
                                    <span>{{ step }}</span>
                                </li>
                            </ol>
                        </div>

                        <div v-if="selectedProject.visitUrl || selectedProject.sourceUrl"
                            class="mt-5 flex flex-wrap gap-3">
                            <a v-if="selectedProject.visitUrl" :href="selectedProject.visitUrl" target="_blank"
                                rel="noopener noreferrer"
                                class="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/85 light:bg-black light:text-white light:hover:bg-black/80">
                                <Globe :size="16" />
                                <span>Visit Project</span>
                                <ExternalLink :size="14" />
                            </a>
                            <a v-if="selectedProject.sourceUrl" :href="selectedProject.sourceUrl" target="_blank"
                                rel="noopener noreferrer"
                                class="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white light:border-black/15 light:text-black/80 light:hover:bg-black/5 light:hover:text-black">
                                <Code2 :size="16" />
                                <span>Source Code</span>
                                <ExternalLink :size="14" />
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </section>
</template>