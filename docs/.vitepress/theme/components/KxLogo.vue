<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number;
    showText?: boolean;
    light?: boolean;
  }>(),
  {
    size: 36,
    showText: true,
    light: false
  }
);
</script>

<template>
  <span class="kx-logo" :class="{ 'is-light': light }">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      class="kx-logo-mark"
    >
      <defs>
        <linearGradient id="kx-logo-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0A1D42" />
          <stop offset="52%" stop-color="#2563EB" />
          <stop offset="100%" stop-color="#7C3AED" />
        </linearGradient>
        <linearGradient id="kx-logo-rim" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38BDF8" />
          <stop offset="100%" stop-color="#A78BFA" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#kx-logo-bg)" />
      <path
        d="M24 9.5L36.5 16.7V31.3L24 38.5L11.5 31.3V16.7L24 9.5Z"
        fill="url(#kx-logo-rim)"
        fill-opacity="0.22"
        stroke="url(#kx-logo-rim)"
        stroke-width="1.4"
      />
      <path d="M24 13.4L33 18.7L24 24L15 18.7L24 13.4Z" fill="#FFFFFF" fill-opacity="0.96" />
      <path d="M15 21.3L23.1 26V35.2L15 30.5V21.3Z" fill="#93C5FD" fill-opacity="0.88" />
      <path d="M33 21.3L24.9 26V35.2L33 30.5V21.3Z" fill="#C4B5FD" fill-opacity="0.92" />
      <circle cx="24" cy="18.7" r="2.2" fill="#2563EB" />
    </svg>
    <span v-if="showText" class="kx-logo-text">
      <strong class="kx-logo-name">可信云</strong>
      <span class="kx-logo-sub">KeXinCloud</span>
    </span>
  </span>
</template>

<style scoped>
.kx-logo {
  display: inline-flex;
  align-items: center;
  gap: 11px;
}

.kx-logo-mark {
  flex-shrink: 0;
  border-radius: 11px;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.24);
}

.kx-logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.kx-logo-name {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--kx-navy);
}

.kx-logo-sub {
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--kx-text-muted);
  text-transform: uppercase;
  margin-top: 2px;
}

.kx-logo.is-light .kx-logo-name {
  color: #ffffff;
}

.kx-logo.is-light .kx-logo-sub {
  color: rgba(203, 220, 255, 0.78);
}
</style>
