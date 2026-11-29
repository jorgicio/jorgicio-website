<template>
  <div>
    <h1>{{ error.status }}</h1>
    <NuxtLink to="/">Go back home</NuxtLink>
  </div>
</template>

<script lang="ts">
  export default {
    name: "error",
    layout: "frontend"
  }
</script>

<script setup lang="ts">
  import type { NuxtError } from '#app';
  import { definePageMeta } from '#imports';

  const props = defineProps<{ error: NuxtError }>();
  definePageMeta({
    layout: "frontend",
    layoutTransition: false
  });
</script>
