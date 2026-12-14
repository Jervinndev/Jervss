<script setup>
import { ref, onMounted } from 'vue';
import { Globe, Code2, ExternalLink, X } from '@lucide/vue';
import gsap from 'gsap';
import { otherProjects, selectedProjects } from '../../data/projects.js'

const proj = ref(null)
const selectedProject = ref(null)

const openProjectModal = (project) => {
    selectedProject.value = project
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
    <section class="w-full 2xl:px-3 px-3 md:px-10 mt-10 pb-12 transition-colors duration-500">
        <div class="mx-auto max-w-5xl w-full">
            <div class="flex items-center justify-between py-3">
                <router-link to="/hero"
                    class="text-[12px] font-mono text-white/60 hover:text-white light:text-black/60 light:hover:text-black transition-colors">
                    BACK TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">03 / PROJECT</span>
            </div>

            <header class="flex flex-col justify-between gap-6 py-10 md:flex-row md:items-end md:py-14">
                <div class="max-w-2xl">
                    <p class="font-mono text-xs uppercase tracking-[0.22em] text-lime-300 light:text-lime-800">
                        Work index / 2025—26
                    </p>
                    <h1
                        class="mt-4 font-Poppins text-4xl font-semibold leading-tight tracking-tight text-white light:text-black sm:text-5xl">
                        Selected work<span class="text-lime-300 light:text-lime-800">.</span>
                    </h1>
                    <p class="mt-4 max-w-xl text-sm leading-7 text-white/50 light:text-black/60">
                        A handful of digital experiences, each shaped around the people and ideas behind it.
                    </p>
                </div>
                <p class="font-mono text-[11px] leading-6 text-white/35 light:text-black/40 md:text-right">
                    {{ selectedProjects.length }} SELECTED<br>
                    {{ otherProjects.length }} MORE PROJECTS
                </p>
            </header>

            <div ref="proj">
                <section aria-labelledby="selected-projects-title">
                    <div
                        class="mb-5 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                        <div>
                            <p
                                class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                                Curated work
                            </p>
                            <h2 id="selected-projects-title"
                                class="mt-1 font-Poppins text-2xl font-semibold text-white light:text-black">
                                Most selected
                            </h2>
                        </div>
                        <span class="font-mono text-[10px] text-white/35 light:text-black/40">01—03</span>
                    </div>
                    <div class="grid gap-x-6 gap-y-8 md:grid-cols-3">
                        <article v-for="(data, index) in selectedProjects" :key="data.id"
                            class="group border border-white/10 light:border-black/10">
                            <button type="button"
                                class="relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                                :aria-label="`View ${data.title} project details`" @click="openProjectModal(data)">
                                <img :src="data.image" :alt="data.alt"
                                    class="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.025] grayscale-100 group-hover:grayscale-0">
                                <span
                                    class="absolute bottom-2 left-2 bg-black/70 px-2 py-1 font-mono text-[10px] text-white/80">
                                    0{{ index + 1 }} / SELECTED
                                </span>
                            </button>
                            <div class="pt-4 p-4">
                                <p
                                    class="font-mono text-[10px] uppercase tracking-[0.15em] text-lime-300 light:text-lime-800">
                                    {{ data.category }}
                                </p>
                                <h3 class="mt-2 font-Poppins text-xl font-medium text-white light:text-black">
                                    {{ data.title }}
                                </h3>
                                <p class="mt-2 min-h-[4.5rem] text-sm leading-6 text-white/45 light:text-black/55">
                                    {{ data.purpose }}
                                </p>
                                <div class="mt-4 flex flex-wrap items-center gap-4">
                                    <button type="button"
                                        class="inline-flex items-center gap-2 font-mono text-[11px] text-white/55 transition-colors hover:text-lime-300 light:text-black/55 light:hover:text-lime-800"
                                        @click="openProjectModal(data)">
                                        Project details
                                        <ExternalLink :size="13" />
                                    </button>
                                    <a v-if="data.visitUrl" :href="data.visitUrl" target="_blank"
                                        rel="noopener noreferrer"
                                        class="inline-flex items-center gap-1 font-mono text-[11px] text-white/40 transition-colors hover:text-white light:text-black/45 light:hover:text-black">
                                        <Globe :size="13" />
                                        Live
                                    </a>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                <section aria-labelledby="more-projects-title" class="pt-12">
                    <div
                        class="mb-5 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                        <h2 id="more-projects-title"
                            class="font-mono text-xs uppercase tracking-[0.18em] text-white/40 light:text-black/45">
                            Other projects
                        </h2>
                        <span class="font-mono text-[10px] text-white/30 light:text-black/35">
                            {{ String(selectedProjects.length + 1).padStart(2, '0') }}—{{
                                String(selectedProjects.length + otherProjects.length).padStart(2, '0')
                            }}
                        </span>
                    </div>
                    <div class="grid gap-x-6 gap-y-8 md:grid-cols-1 lg:grid-cols-1">
                        <article v-for="data in otherProjects" :key="data.id"
                            class="group 2xl:flex grid 2xl:h-50 h-full border border-white/10 light:border-black/10">
                            <div class="overflow-hidden">
                                <button type="button"
                                    class="relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                                    :aria-label="`View ${data.title} project details`" @click="openProjectModal(data)">
                                    <img :src="data.image" :alt="data.alt"
                                        class="aspect-[16/10] w-full h-auto object-cover transition duration-700">
                                </button>
                            </div>
                            <div class="pt-4 p-4">
                                <p
                                    class="font-mono text-[10px] uppercase tracking-[0.15em] text-lime-300 light:text-lime-800">
                                    {{ data.category }}
                                </p>
                                <h3 class="mt-2 font-Poppins text-xl font-medium text-white light:text-black">
                                    {{ data.title }}
                                </h3>
                                <p
                                    class="mt-2 min-h-[4.5rem] text-sm lowercase leading-6 text-white/45 light:text-black/55">
                                    {{ data.purpose }}
                                </p>
                                <button type="button"
                                    class="mt-4 inline-flex items-center gap-2 font-mono text-[11px] text-white/55 transition-colors hover:text-lime-300 light:text-black/55 light:hover:text-lime-800"
                                    @click="openProjectModal(data)">
                                    Project details
                                    <ExternalLink :size="13" />
                                </button>
                            </div>
                        </article>
                    </div>
                </section>
            </div>


            <Transition enter-active-class="transition-opacity duration-300"
                leave-active-class="transition-opacity duration-300 ease-in-out" enter-from-class="opacity-0"
                enter-to-class="opacity-100">
                <div v-if="selectedProject"
                    class="fixed inset-0 z-[100] flex items-center justify-center light:bg-white/80 bg-black/80 p-4 backdrop-blur-sm"
                    role="presentation" @click.self="closeProjectModal" @keydown.esc.window="closeProjectModal">
                    <section
                        class="relative grid max-h-[85vh] w-full max-w-7xl grid-cols-1 overflow-y-auto rounded-2xl border border-gray-300/10 bg-[#0d0d0d] text-white light:border-black/10 light:bg-white light:text-black md:grid-cols-2"
                        role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
                        <img :src="selectedProject.image" :alt="selectedProject.alt"
                            class="aspect-[4/3] w-full object-fill md:aspect-auto md:h-full md:min-h-[36rem]">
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
                                <h3
                                    class="text-xs font-mono uppercase tracking-wider text-white/40 light:text-black/40">
                                    Purpose</h3>
                                <p class="mt-2 text-sm leading-6 text-white/70 light:text-black/70">
                                    {{ selectedProject.modalDescription }}
                                </p>
                            </div>

                            <div class="mt-6">
                                <h3
                                    class="text-xs font-mono uppercase tracking-wider text-white/40 light:text-black/40">
                                    Tech stack</h3>
                                <div class="mt-3 flex flex-wrap gap-2">
                                    <span v-for="stack in selectedProject.techStack" :key="stack"
                                        class="rounded-full border border-gray-300/10 bg-white/5 px-3 py-1 text-xs text-white/70 light:border-black/10 light:bg-black/5 light:text-black/70">
                                        {{ stack }}
                                    </span>
                                </div>
                            </div>

                            <div class="mt-6">
                                <h3
                                    class="text-xs font-mono uppercase tracking-wider text-white/40 light:text-black/40">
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
            </Transition>
        </div>
    </section>
</template>