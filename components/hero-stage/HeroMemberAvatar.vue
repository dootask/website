<template>
  <span class="relative inline-flex shrink-0" :style="{ width: `${px}px`, height: `${px}px` }">
    <svg
      :width="px"
      :height="px"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="w-full h-full rounded-full block"
      :class="ringClass"
      aria-hidden="true"
    >
      <defs>
        <linearGradient :id="`av-bg-${uid}`" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" :stop-color="spec.bgFrom" />
          <stop offset="100%" :stop-color="spec.bgTo" />
        </linearGradient>
        <clipPath :id="`av-clip-${uid}`">
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>

      <g :clip-path="`url(#av-clip-${uid})`">
        <!-- Soft editorial gradient backdrop -->
        <rect width="40" height="40" :fill="`url(#av-bg-${uid})`" />
        <!-- Subtle architectural highlight arc -->
        <circle cx="31" cy="9" r="13" fill="white" fill-opacity="0.22" />

        <!-- Back Hair (for longer hairstyles) -->
        <path
          v-if="spec.hairStyle === 'bob'"
          d="M10.5 18.5C10.5 11.2 14.4 7.8 20 7.8C25.6 7.8 29.5 11.2 29.5 18.5V26.2C29.5 27.6 28.4 28.6 27 28.6H13C11.6 28.6 10.5 27.6 10.5 26.2V18.5Z"
          :fill="spec.hair"
        />
        <path
          v-else-if="spec.hairStyle === 'long'"
          d="M10.2 19C10.2 11 14.2 7.5 20 7.5C25.8 7.5 29.8 11 29.8 19V30.5H10.2V19Z"
          :fill="spec.hair"
        />
        <g v-else-if="spec.hairStyle === 'bun'">
          <circle cx="20" cy="7.8" r="4.1" :fill="spec.hair" />
          <path d="M11.6 18C11.6 12 15.1 9.2 20 9.2C24.9 9.2 28.4 12 28.4 18V22.5H11.6V18Z" :fill="spec.hair" />
        </g>

        <!-- Shoulders & Tailored Collar / Shirt -->
        <path
          d="M8.2 41C9 34.1 13.7 29.5 20 29.5C26.3 29.5 31 34.1 31.8 41H8.2Z"
          :fill="spec.shirt"
        />

        <!-- Neck -->
        <rect x="17.2" y="25.6" width="5.6" height="5.6" rx="2.6" :fill="spec.skinShadow" />

        <!-- Head -->
        <ellipse cx="20" cy="21.1" rx="7.4" ry="8.2" :fill="spec.skin" />

        <!-- Front Hair Styles -->
        <path
          v-if="spec.hairStyle === 'side'"
          d="M12.1 18.6C11.7 12 15.4 9 20.4 9C25 9 28.2 12 28 18.4C26.4 15 23.8 13.8 20.3 14C16.5 14.2 13.9 15.4 12.1 18.6Z"
          :fill="spec.hair"
        />
        <path
          v-else-if="spec.hairStyle === 'crop'"
          d="M12.7 17.4C12.7 12.1 15.8 9.4 20 9.4C24.2 9.4 27.3 12.1 27.3 17.4C25.5 14.8 23.1 13.9 20 13.9C16.9 13.9 14.5 14.8 12.7 17.4Z"
          :fill="spec.hair"
        />
        <path
          v-else-if="spec.hairStyle === 'bob'"
          d="M12.5 17.4C13.2 12.5 16.2 10.4 20 10.4C23.8 10.4 26.8 12.5 27.5 17.4C25.4 14.6 22.8 13.6 20 13.6C17.2 13.6 14.6 14.6 12.5 17.4Z"
          :fill="spec.hair"
        />
        <path
          v-else-if="spec.hairStyle === 'long'"
          d="M12.5 18C13 12.4 16 10.2 20 10.2C24 10.2 27 12.4 27.5 18C25.6 14.8 23.2 13.6 20 13.6C16.8 13.6 14.4 14.8 12.5 18Z"
          :fill="spec.hair"
        />
        <path
          v-else-if="spec.hairStyle === 'bun'"
          d="M12.7 17.6C13.4 12.7 16.4 10.8 20 10.8C23.6 10.8 26.6 12.7 27.3 17.6C25.1 15 22.7 14 20 14C17.3 14 14.9 15 12.7 17.6Z"
          :fill="spec.hair"
        />
        <path
          v-else-if="spec.hairStyle === 'part'"
          d="M12.5 17.6C12.5 12 15.6 9.3 20.1 9.3C24.6 9.3 27.5 12.1 27.4 17.5C25.7 14.8 23.8 13.4 21.8 13.2C20.5 14.6 17.2 15.1 12.5 17.6Z"
          :fill="spec.hair"
        />

        <!-- Minimalist Facial Features (Crisp Editorial) -->
        <circle cx="17.4" cy="19.9" r="1.1" fill="#1F2937" />
        <circle cx="23.2" cy="19.9" r="1.1" fill="#1F2937" />

        <!-- Optional Designer Glasses -->
        <g v-if="spec.glasses" stroke="#1F2937" stroke-width="1.15" fill="none">
          <rect x="14.8" y="18.1" width="4.8" height="3.8" rx="1.6" />
          <rect x="20.8" y="18.1" width="4.8" height="3.8" rx="1.6" />
          <path d="M19.6 20H20.8" />
        </g>

        <!-- Subtle Warm Smile -->
        <path
          d="M17.7 23.1C18.5 23.95 19.3 24.3 20 24.3C20.7 24.3 21.5 23.95 22.3 23.1"
          stroke="#9A5B44"
          stroke-width="1.25"
          stroke-linecap="round"
        />
      </g>
    </svg>

    <!-- Optional Crisp Presence Dot -->
    <span
      v-if="status"
      class="absolute right-0 bottom-0 rounded-full border"
      :class="px >= 30 ? 'w-[8.3px] h-[8.3px]' : 'w-[7px] h-[7px]'"
      :style="{
        background: status === 'away' ? (isDark ? '#C98419' : '#F5A524') : (isDark ? '#5E9E48' : '#84C56A'),
        borderColor: dotRing || (isDark ? '#2C2C2E' : '#FFFFFF'),
      }"
    />
  </span>
</template>

<script setup lang="ts">
export type HeroMemberId = 'lin' | 'su' | 'chen' | 'xu' | 'lu' | 'wen'

const props = withDefaults(
  defineProps<{
    member: HeroMemberId
    size?: number
    isDark?: boolean
    ring?: boolean
    status?: 'online' | 'away' | ''
    dotRing?: string
  }>(),
  {
    size: 32,
    isDark: false,
    ring: false,
    status: '',
    dotRing: '',
  },
)

const uid = useId()
const px = computed(() => props.size)

const ringClass = computed(() => {
  if (!props.ring) return ''
  return props.isDark ? 'ring-2 ring-[#1C1C1E]' : 'ring-2 ring-white'
})

interface AvatarSpec {
  bgFrom: string
  bgTo: string
  shirt: string
  hair: string
  hairStyle: 'side' | 'bob' | 'crop' | 'long' | 'part' | 'bun'
  skin: string
  skinShadow: string
  glasses?: boolean
}

const specs: Record<HeroMemberId, AvatarSpec> = {
  lin: {
    bgFrom: '#DBEAFE',
    bgTo: '#BFDBFE',
    shirt: '#2563EB',
    hair: '#1E293B',
    hairStyle: 'side',
    skin: '#FCD9BD',
    skinShadow: '#F2C09C',
  },
  su: {
    bgFrom: '#FCE7F3',
    bgTo: '#FBCFE8',
    shirt: '#DB2777',
    hair: '#451A03',
    hairStyle: 'bob',
    skin: '#FDE2CC',
    skinShadow: '#F3C7A6',
  },
  chen: {
    bgFrom: '#D1FAE5',
    bgTo: '#A7F3D0',
    shirt: '#059669',
    hair: '#111827',
    hairStyle: 'crop',
    skin: '#FCD6B8',
    skinShadow: '#EBB995',
    glasses: true,
  },
  xu: {
    bgFrom: '#EDE9FE',
    bgTo: '#DDD6FE',
    shirt: '#7C3AED',
    hair: '#312E81',
    hairStyle: 'long',
    skin: '#FDE4CE',
    skinShadow: '#F1C8A8',
  },
  lu: {
    bgFrom: '#FFEDD5',
    bgTo: '#FED7AA',
    shirt: '#EA580C',
    hair: '#1F2937',
    hairStyle: 'part',
    skin: '#FBD2B2',
    skinShadow: '#EAB48E',
  },
  wen: {
    bgFrom: '#CCFBF1',
    bgTo: '#99F6E4',
    shirt: '#0D9488',
    hair: '#134E4A',
    hairStyle: 'bun',
    skin: '#FDE0C6',
    skinShadow: '#EFC2A0',
  },
}

const spec = computed(() => specs[props.member])
</script>
