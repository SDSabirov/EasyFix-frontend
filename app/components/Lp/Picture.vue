<template>
  <!-- An <img> with optional <source>s (display: contents, so the <img> lays out as if
       the <picture> weren't there). Attributes go to the <img>. -->
  <picture class="contents">
    <source v-for="s in sources" :key="s.type" :type="s.type" :srcset="s.srcset" />
    <img v-bind="$attrs" :src="src" />
  </picture>
</template>

<script setup>
// sources: [{ type: 'image/webp', srcset }] from utils/ppcCms.js; empty for built-in pictures.
defineOptions({ inheritAttrs: false })
defineProps({
  src: { type: String, default: undefined },
  sources: { type: Array, default: () => [] },
})
</script>
