<script setup lang="ts">
// Overlapping round avatars; each one lifts and shows its label on hover, keyboard focus or tap.
export interface Avatar {
  label: string
  src?: string
  /** Shown when there is no picture: initials, or an icon name. */
  initials?: string
  icon?: string
  tone: 'mint' | 'blush' | 'gold'
}

const props = withDefaults(defineProps<{ avatars: Avatar[]; maxVisible?: number }>(), { maxVisible: 5 })
const visible = computed(() => props.avatars.slice(0, props.maxVisible))
const extra = computed(() => props.avatars.length - visible.value.length)
const active = ref<number | null>(null)
const TONES = { mint: 'bg-mint text-mint-deep', blush: 'bg-blush text-blush-deep', gold: 'bg-gold-soft text-gold-deep' } as const
</script>

<template>
  <ul class="flex items-center pl-3">
    <li v-for="(avatar, i) in visible" :key="i" class="relative -ml-3" :style="{ zIndex: active === i ? 20 : visible.length - i }">
      <button
        type="button"
        :aria-label="avatar.label"
        :class="['grid size-11 place-items-center overflow-hidden rounded-full border-[3px] border-cream text-sm font-semibold transition-transform duration-300 motion-reduce:transition-none', TONES[avatar.tone], active === i ? '-translate-y-2' : '']"
        @pointerenter="active = i"
        @pointerleave="active = null"
        @focus="active = i"
        @blur="active = null"
        @click="active = i"
      >
        <img v-if="avatar.src" :src="avatar.src" alt="" width="44" height="44" class="size-full object-cover" />
        <Icon v-else-if="avatar.icon" :name="avatar.icon" class="size-[18px]" />
        <span v-else aria-hidden="true">{{ avatar.initials }}</span>
      </button>
      <Transition
        enter-from-class="translate-y-2 scale-75 opacity-0"
        leave-to-class="translate-y-2 scale-75 opacity-0"
        enter-active-class="transition duration-200"
        leave-active-class="transition duration-150"
      >
        <span
          v-if="active === i"
          aria-hidden="true"
          :class="['pointer-events-none absolute bottom-full mb-3 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-cream shadow-lg', i === 0 ? 'left-0' : 'left-1/2 -translate-x-1/2']"
          >{{ avatar.label }}</span
        >
      </Transition>
    </li>
    <li v-if="extra > 0" class="-ml-3 grid size-11 place-items-center rounded-full border-[3px] border-cream bg-ink text-xs font-semibold text-cream">+{{ extra }}</li>
  </ul>
</template>
