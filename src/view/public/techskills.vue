<script setup>
import { Icon } from '@iconify/vue';
import { skillGroups } from '../../data/skills.js';

const skillCount = skillGroups.reduce((total, group) => total + group.skills.length, 0);
</script>

<template>
    <section class="w-full 2xl:px-3 px-3 md:px-10 mt-10 pb-12 transition-colors duration-500">
        <div class="mx-auto max-w-5xl w-full">
            <div class="flex items-center justify-between py-3">
                <router-link to="/hero"
                    class="text-[12px] font-mono text-white/60 hover:text-white light:text-black/60 light:hover:text-black transition-colors">
                    BACK TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">05 / SKILLS</span>
            </div>

            <header class="flex flex-col justify-between gap-6 py-10 md:flex-row md:items-end md:py-14">
                <div class="max-w-2xl">
                    <p class="font-mono text-xs uppercase tracking-[0.22em] text-lime-300 light:text-lime-800">
                        Tools &amp; practice
                    </p>
                    <h1
                        class="mt-4 font-Poppins text-4xl font-semibold leading-tight tracking-tight text-white light:text-black sm:text-5xl">
                        Skills &amp; tools<span class="text-lime-300 light:text-lime-800">.</span>
                    </h1>
                    <p class="mt-4 max-w-xl text-sm leading-7 text-white/50 light:text-black/60">
                        The technologies and creative tools I use to shape thoughtful, useful digital experiences.
                    </p>
                </div>
                <p class="font-mono text-[11px] leading-6 text-white/35 light:text-black/40 md:text-right">
                    {{ String(skillGroups.length).padStart(2, '0') }} CATEGORIES<br>
                    {{ String(skillCount).padStart(2, '0') }} TOOLS
                </p>
            </header>

            <section aria-labelledby="skill-groups-title">
                <div class="mb-5 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                    <div>
                        <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                            Current toolkit
                        </p>
                        <h2 id="skill-groups-title"
                            class="mt-1 font-Poppins text-2xl font-semibold text-white light:text-black">
                            Areas of focus
                        </h2>
                    </div>
                    <span class="font-mono text-[10px] text-white/35 light:text-black/40">01—04</span>
                </div>

                <div class="grid gap-4 md:grid-cols-2">
                    <article v-for="(group, index) in skillGroups" :key="group.id"
                        class="border border-white/10 p-5 light:border-black/10">
                        <div
                            class="mb-5 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                            <h3 class="font-Poppins text-lg font-medium text-white light:text-black">
                                {{ group.title }}
                            </h3>
                            <span class="font-mono text-[10px] text-white/35 light:text-black/40">
                                0{{ index + 1 }} / {{ String(group.skills.length).padStart(2, '0') }}
                            </span>
                        </div>
                        <ul class="grid grid-cols-2 gap-3">
                            <li v-for="skill in group.skills" :key="skill.name"
                                class="flex min-h-14 items-center gap-3 border border-white/5 bg-black px-3 py-2 light:border-black/5 light:bg-white">
                                <Icon :icon="skill.icon" class="h-6 w-6 shrink-0 text-lime-300 light:text-lime-800"
                                    aria-hidden="true" />
                                <span class="text-sm text-white/70 light:text-black/70">{{ skill.name }}</span>
                            </li>
                        </ul>
                    </article>
                </div>
            </section>
        </div>
    </section>
</template>
