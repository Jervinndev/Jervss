<script setup>
import { reactive, ref } from 'vue'
import { ArrowRight } from '@lucide/vue'
import emailjs from '@emailjs/browser'
import Visitors from '../../components/visitors.vue'

const form = reactive({ name: '', email: '', subject: '', message: '' })
const submitted = ref(false)
const sending = ref(false)
const errorMsg = ref('')

const SERVICE_ID = 'service_mbkbwzq'
const TEMPLATE_ID = 'template_yofoi6b'
const PUBLIC_KEY = '17z0ZVnsFuf-4s8hC'

async function handleSubmit() {
    errorMsg.value = ''

    if (!form.name || !form.email || !form.message) {
        errorMsg.value = 'Please fill out name, email, and message.'
        return
    }

    sending.value = true

    try {
        await emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            {
                from_name: form.name,
                from_email: form.email,
                subject: form.subject || '(no subject)',
                message: form.message,
            },
            PUBLIC_KEY
        )

        submitted.value = true
        form.name = ''
        form.email = ''
        form.subject = ''
        form.message = ''
        setTimeout(() => (submitted.value = false), 4000)
    } catch (err) {
        console.error('EmailJS error:', err)
        errorMsg.value = 'Failed to send message. Please try again or email me directly.'
    } finally {
        sending.value = false
    }
}
</script>

<template>
    <section class="w-full 2xl:px-3 px-3 md:px-10 mt-10 pb-12 transition-colors duration-500">
        <div class="mx-auto max-w-5xl w-full">
            <div class="flex items-center justify-between py-3">
                <router-link to="/hero"
                    class="text-[12px] font-mono text-white/60 hover:text-white light:text-black/60 light:hover:text-black transition-colors">
                    BACK TO HOME
                </router-link>
                <span class="text-[12px] font-mono text-white/40 light:text-black/40">07 / COLLABORATION</span>
            </div>

            <header class="flex flex-col justify-between gap-6 py-10 md:flex-row md:items-end md:py-14">
                <div class="max-w-2xl">
                    <p class="font-mono text-xs uppercase tracking-[0.22em] text-lime-300 light:text-lime-800">
                        Open for collaboration
                    </p>
                    <h1 id="collaboration-title"
                        class="mt-4 font-Poppins text-4xl font-semibold leading-tight tracking-tight text-white light:text-black sm:text-5xl">
                        Let’s build together<span class="text-lime-300 light:text-lime-800">.</span>
                    </h1>
                    <p class="mt-4 max-w-xl text-sm leading-7 text-white/50 light:text-black/60">
                        Have an idea, a project, or a question? Share a little about it and let’s figure out the next step.
                    </p>
                </div>
                <p class="font-mono text-[11px] leading-6 text-white/35 light:text-black/40 md:text-right">
                    CURRENTLY AVAILABLE<br>
                    FOR SELECT PROJECTS
                </p>
            </header>

            <section aria-labelledby="collaboration-details-title">
                <div class="mb-5 flex items-center justify-between border-b border-white/10 pb-3 light:border-black/10">
                    <div>
                        <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                            Start a conversation
                        </p>
                        <h2 id="collaboration-details-title"
                            class="mt-1 font-Poppins text-2xl font-semibold text-white light:text-black">
                            Tell me about your idea
                        </h2>
                    </div>
                    <span class="font-mono text-[10px] text-white/35 light:text-black/40">01—02</span>
                </div>

                <div class="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                    <aside class="flex flex-col justify-between gap-4 border border-white/10 p-5 light:border-black/10">
                        <div>
                            <p class="font-mono text-[10px] uppercase tracking-[0.15em] text-lime-300 light:text-lime-800">
                                Good work starts with a conversation
                            </p>
                            <p class="mt-4 max-w-md text-sm leading-7 text-white/50 light:text-black/60">
                                Whether you need a fresh interface, a responsive website, or a creative partner, I’d love
                                to hear what you’re working on.
                            </p>
                        </div>
                        <div class="flex items-center justify-between gap-3 border border-white/10 bg-black px-4 py-4 light:border-black/10 light:bg-white">
                            <div class="flex items-center gap-3">
                                <span class="relative flex h-2.5 w-2.5">
                                    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60"></span>
                                    <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
                                </span>
                                <span class="text-sm text-white/60 light:text-black/60">Available for freelance work</span>
                            </div>
                            <Visitors />
                        </div>
                    </aside>

                    <div class="border border-white/10 bg-black p-5 light:border-black/10 light:bg-white sm:p-6">
                        <h3 class="font-Poppins text-lg font-semibold text-white light:text-black">Send a message</h3>
                        <p class="mt-1 text-sm text-white/40 light:text-black/50">
                            Fields marked as required help me get back to you.
                        </p>

                        <form @submit.prevent="handleSubmit" class="mt-6 flex flex-col gap-5">
                            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label for="collab-name"
                                        class="mb-2 block font-mono text-[10px] text-white/50 light:text-black/50">NAME
                                        <span aria-hidden="true">*</span></label>
                                    <input id="collab-name" v-model="form.name" type="text" required
                                        autocomplete="name" placeholder="Juan Dela Cruz"
                                        class="w-full border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-lime-300/60 light:border-black/10 light:bg-gray-50 light:text-black light:placeholder:text-black/30 light:focus:border-lime-800/60" />
                                </div>
                                <div>
                                    <label for="collab-email"
                                        class="mb-2 block font-mono text-[10px] text-white/50 light:text-black/50">EMAIL
                                        <span aria-hidden="true">*</span></label>
                                    <input id="collab-email" v-model="form.email" type="email" required
                                        autocomplete="email" placeholder="you@email.com"
                                        class="w-full border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-lime-300/60 light:border-black/10 light:bg-gray-50 light:text-black light:placeholder:text-black/30 light:focus:border-lime-800/60" />
                                </div>
                            </div>

                            <div>
                                <label for="collab-subject"
                                    class="mb-2 block font-mono text-[10px] text-white/50 light:text-black/50">SUBJECT</label>
                                <input id="collab-subject" v-model="form.subject" type="text"
                                    placeholder="Project inquiry"
                                    class="w-full border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-lime-300/60 light:border-black/10 light:bg-gray-50 light:text-black light:placeholder:text-black/30 light:focus:border-lime-800/60" />
                            </div>

                            <div>
                                <label for="collab-message"
                                    class="mb-2 block font-mono text-[10px] text-white/50 light:text-black/50">MESSAGE
                                    <span aria-hidden="true">*</span></label>
                                <textarea id="collab-message" v-model="form.message" rows="5" required
                                    placeholder="Tell me about your project..."
                                    class="w-full resize-y border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-lime-300/60 light:border-black/10 light:bg-gray-50 light:text-black light:placeholder:text-black/30 light:focus:border-lime-800/60" />
                            </div>

                            <button type="submit" :disabled="sending"
                                class="inline-flex items-center justify-center gap-2 bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-black transition-colors hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50 light:bg-black light:text-white light:hover:bg-lime-800">
                                {{ sending ? 'SENDING...' : 'SEND MESSAGE' }}
                                <ArrowRight v-if="!sending" class="h-4 w-4" aria-hidden="true" />
                            </button>

                            <p v-if="submitted" role="status" class="text-center text-sm text-green-500">
                                Message sent! I'll get back to you soon.
                            </p>
                            <p v-if="errorMsg" role="alert" class="text-center text-sm text-red-500">
                                {{ errorMsg }}
                            </p>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    </section>
</template>
