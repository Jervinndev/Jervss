<script setup>
const processSteps = [
    { number: '01', phase: 'START', title: 'Understand the idea', description: 'I begin by figuring out what the project should do, who it is for, and what a good result should look like.' },
    { number: '02', phase: 'PLAN', title: 'Map out the content', description: 'I break the idea into pages, sections, and features, then organize the information before building.' },
    { number: '03', phase: 'BUILD', title: 'Create the experience', description: 'I turn the plan into responsive layouts and reusable components, then add the interactions that make it work.' },
    { number: '04', phase: 'REFINE', title: 'Test and improve', description: 'I check the project on different screen sizes, fix issues, and polish the details before sharing it.' },
]

const workPrinciples = [
    { title: 'Purpose', description: 'Every project starts with a clear goal and the people it is for.' },
    { title: 'Clarity', description: 'Simple layouts help people find and understand what they need.' },
    { title: 'Responsive', description: 'The experience should feel comfortable on mobile and desktop.' },
    { title: 'Iteration', description: 'I test, learn, and refine the details as I go.' },
]

const tesdaQualifications = [
    {
        code: '01',
        title: 'Computer Systems Servicing',
        level: 'NC II',
    },
    {
        code: '02',
        title: 'Cyber Threat Monitoring',
        level: 'Level I',
    },
]
</script>

<template>
    <section class="w-full 2xl:px-3 px-3 md:px-10 mt-10 transition-colors duration-500">
        <main class="mx-auto max-w-5xl w-full">
            <div class="flex items-center justify-between py-3">
                <router-link to="/hero"
                    class="text-[12px] font-normal font-mono text-white/60 hover:text-white light:text-black/60 light:hover:text-black transition-colors">
                    BACK TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">02 / ABOUT</span>
            </div>

            <div class="grid md:grid-cols-[1.4fr_0.6fr] gap-8 md:gap-12 items-start py-8 md:py-10">
                <div class="max-w-3xl">
                    <p class="text-xs font-mono tracking-widest text-lime-300 light:text-lime-800">GET TO KNOW ME</p>
                    <h1
                        class="mt-4 font-black font-space-mono text-3xl sm:text-4xl md:text-5xl leading-tight text-white light:text-black">
                        Building digital experiences with purpose.
                    </h1>
                    <p
                        class="mt-5 max-w-2xl font-Poppins text-sm md:text-base leading-7 text-white/55 light:text-black/60">
                        I’m Mark Jervin Villones, a front-end developer from Binangonan, Rizal. I turn ideas into clean,
                        responsive websites that are easy to explore and enjoyable to use.
                    </p>
                    <p
                        class="mt-3 max-w-2xl font-Poppins text-sm md:text-base leading-7 text-white/55 light:text-black/60">
                        I'm currently focused on upskilling, exploring new technologies, and discovering the path I want
                        to pursue in tech. I enjoy learning new things, experimenting with different tools, and building
                        projects along the way. I'm always open to new challenges and opportunities that help me grow,
                        improve, and become a better developer.
                    </p>
                    <div class="mt-6 flex flex-wrap gap-2">
                        <span v-for="skill in ['Front-end development', 'UI/UX', 'Visual design']" :key="skill"
                            class="rounded-full border border-gray-300/10 light:border-black/10 px-3 py-1.5 text-xs font-mono text-white/55 light:text-black/55">
                            {{ skill }}
                        </span>
                    </div>
                </div>
                <div class="md:border-l md:border-gray-300/10 md:light:border-black/10 md:pl-6 flex flex-col gap-5">
                    <div>
                        <p class="font-mono text-[11px] tracking-wider text-white/35 light:text-black/40">BASED IN</p>
                        <p class="mt-2 font-Poppins text-sm text-white/75 light:text-black/75">Binangonan, Rizal</p>
                    </div>
                    <div>
                        <p class="font-mono text-[11px] tracking-wider text-white/35 light:text-black/40">CURRENT FOCUS
                        </p>
                        <p class="mt-2 font-Poppins text-sm leading-6 text-white/55 light:text-black/60">
                            Front-end development, useful interfaces, and learning through hands-on projects.
                        </p>
                    </div>
                    <div>
                        <p class="font-mono text-[11px] tracking-wider text-white/35 light:text-black/40">WORKING STYLE
                        </p>
                        <p class="mt-2 font-Poppins text-sm leading-6 text-white/55 light:text-black/60">
                            Curious, detail-oriented, and always open to improving the work.
                        </p>
                    </div>
                </div>
            </div>

            <section aria-labelledby="process-title" class="border-t border-gray-300/10 light:border-black/10 py-7">
                <div class="mb-4 flex items-end justify-between gap-4">
                    <div>
                        <p class="text-xs font-mono text-lime-300 light:text-lime-800">MY WORKFLOW</p>
                        <h2 id="process-title"
                            class="mt-1 font-Poppins text-lg font-medium text-white/80 light:text-black/80">
                            How I build a project
                        </h2>
                    </div>
                    <span class="shrink-0 text-[11px] font-mono text-white/35 light:text-black/40">
                        IDEA <span aria-hidden="true">→</span> BUILD <span aria-hidden="true">→</span> IMPROVE
                    </span>
                </div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <article v-for="step in processSteps" :key="step.number"
                        class="rounded-lg border border-gray-300/10 light:border-black/10 bg-black light:bg-white p-4 md:p-5">
                        <div class="flex items-center justify-between">
                            <span class="font-mono text-xs tracking-widest text-white/40 light:text-black/45">
                                {{ step.phase }}
                            </span>
                            <span class="font-mono text-sm text-white/35 light:text-black/35">{{ step.number }}</span>
                        </div>
                        <h3 class="mt-5 font-Poppins text-sm font-medium text-white/85 light:text-black/80">
                            {{ step.title }}
                        </h3>
                        <p class="mt-2 font-Poppins text-xs leading-6 text-white/50 light:text-black/55">
                            {{ step.description }}
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="tesda-title"
                class="border-t border-gray-300/10 light:border-black/10 py-7">
                <div class="mb-4 flex items-end justify-between gap-4">
                    <div>
                        <p class="text-xs font-mono text-lime-300 light:text-lime-800">TESDA</p>
                        <h2 id="tesda-title"
                            class="mt-1 font-Poppins text-lg font-medium text-white/80 light:text-black/80">
                            Training &amp; qualifications
                        </h2>
                    </div>
                    <span class="shrink-0 text-[11px] font-mono text-white/35 light:text-black/40">
                        CERTIFICATION
                    </span>
                </div>
                <div class="grid gap-3 md:grid-cols-2">
                    <article v-for="qualification in tesdaQualifications" :key="qualification.code"
                        class="rounded-lg border border-gray-300/10 light:border-black/10 bg-black light:bg-white p-4 md:p-5">
                        <div class="flex items-start justify-between gap-4">
                            <div>
                                <p class="font-Poppins text-sm font-medium text-white/85 light:text-black/80">
                                    {{ qualification.title }}
                                </p>
                                <p class="mt-2 font-mono text-xs text-lime-300 light:text-lime-800">
                                    {{ qualification.level }}
                                </p>
                            </div>
                            <span class="font-mono text-sm text-white/35 light:text-black/35">
                                {{ qualification.code }}
                            </span>
                        </div>
                    </article>
                </div>
            </section>

            <section aria-labelledby="principles-title"
                class="border-t border-gray-300/10 light:border-black/10 pt-6 mb-8">
                <h2 id="principles-title"
                    class="mb-4 text-xs font-mono tracking-widest text-lime-300 light:text-lime-800">
                    WHAT MATTERS IN MY WORK
                </h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <article v-for="principle in workPrinciples" :key="principle.title"
                        class="rounded-lg border border-gray-300/10 light:border-black/10 bg-black light:bg-white p-4">
                        <h3 class="font-Poppins text-sm font-medium text-white/80 light:text-black/80">
                            {{ principle.title }}
                        </h3>
                        <p class="mt-2 font-Poppins text-[11px] leading-5 text-white/45 light:text-black/55">
                            {{ principle.description }}
                        </p>
                    </article>
                </div>
            </section>
        </main>
    </section>
</template>