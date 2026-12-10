<template>
  <div>
    <h1>Contacto</h1>
    <h4>¿Quieres contactarme? ¡Escríbeme y trabajemos juntos!</h4>
    <NuxtLink to="mailto:jpizarrocallejas@gmail.com?subject='Hola, quiero contactarte'" class="inline-block text-center font-medium px-5 py-2.5 hover:bg-slate-200 rounded-xl border border-indigo-800">jpizarrocallejas [at] gmail [dot] com</NuxtLink>
    <div id="socials" class="mt-4">
      <h2 class="title">Encuéntrame en</h2>
      <ul class="grid grid-cols-3 gap-0 justify-center">
        <li v-for="social in socials" :key="social.name">
          <NuxtLink :to="social.url" target="_blank" class="block w-full">
            <UButton :icon="social.icon"
              :aria-label="social.name"
              :label="social.name"
              class="social-button w-full justify-center"
              variant="soft"
              size="xl"
            ></UButton>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
<script lang="ts">

  export default {
    name: "contacto",
    layout: "frontend",
    transition: "pagina"
  };
</script>

<script lang="ts" setup>
  import { definePageMeta } from '#imports';
  import { useSocials } from '~/composables/useSocials';

  definePageMeta({
    layout: "frontend",
    layoutTransition: true
  });

  const { socials } = useSocials();
</script>
