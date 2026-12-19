<script setup>
import { ref, onMounted } from 'vue'

const username = 'Jervinndev'
const weeks = ref([])
const error = ref('')
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const colors = [
    'bg-neutral-900 light:bg-neutral-100',
    'bg-neutral-700 light:bg-neutral-300',
    'bg-neutral-500 light:bg-neutral-500',
    'bg-neutral-300 light:bg-neutral-700',
    'bg-white light:bg-black'
]

const getMonthLabel = (week) => {
    const firstOfMonth = week.find((day) => day && Number(day.date.slice(8, 10)) <= 7)
    return firstOfMonth
        ? months[new Date(`${firstOfMonth.date}T00:00:00Z`).getUTCMonth()]
        : ''
}

onMounted(async () => {
    try {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
        if (!res.ok) throw new Error(`GitHub contributions request failed (${res.status})`)

        const { contributions } = await res.json()
        if (!Array.isArray(contributions)) throw new Error('GitHub contributions response is invalid')

        if (!contributions.length) return

        const firstDay = new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay()
        const all = [...Array(firstDay).fill(null), ...contributions]
        for (let i = 0; i < all.length; i += 7) weeks.value.push(all.slice(i, i + 7))
    } catch (err) {
        console.error('Unable to load GitHub contributions:', err)
        error.value = 'GitHub contributions are temporarily unavailable.'
    }
})
</script>

<template>
    <div class="mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-3 light:border-black/10">
        <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-300 light:text-lime-800">
                05 / Contribution
            </p>
            <h2 class="mt-1 font-Poppins text-lg font-medium text-white light:text-black">
                Github
            </h2>
        </div>
    </div>
    <p v-if="error" class="p-4 text-sm text-neutral-500">{{ error }}</p>

    <div v-else-if="weeks.length"
        class="w-full overflow-x-auto rounded-xl border border-neutral-800 light:border-neutral-200 light:bg-white bg-black p-4 text-[11px] text-neutral-500">
        <!-- Months -->
        <div class="flex pl-8 mb-1.5 text-neutral-300 light:text-neutral-700">
            <span v-for="(w, i) in weeks" :key="i" class="w-[15px] shrink-0">
                {{ getMonthLabel(w) }}
            </span>
        </div>

        <!-- Grid -->
        <div class="flex gap-2">
            <div class="grid grid-rows-7 gap-[3px] pr-1 text-neutral-300 light:text-neutral-700 select-none">
                <span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span>
            </div>
            <div class="flex gap-[3px]">
                <div v-for="(w, wi) in weeks" :key="wi" class="grid grid-rows-7 gap-[3px]">
                    <div v-for="(d, di) in w" :key="di" class="w-3 h-3 rounded-[2px]"
                        :class="d ? colors[d.level] : 'bg-transparent'"
                        :title="d ? `${d.count} contributions on ${d.date}` : ''" />
                </div>
            </div>
        </div>

        <!-- Legend -->
        <div class="flex items-center justify-end gap-1 mt-3">
            <span class="mr-1">Less</span>
            <span v-for="c in colors" :key="c" class="w-2.5 h-2.5 rounded-[2px]" :class="c" />
            <span class="ml-1">More</span>
        </div>
    </div>
</template>
