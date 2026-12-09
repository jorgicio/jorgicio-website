<template>
  <div>
    <section class="card">
      <div id="image" class="col-span-2">
        <NuxtImg src="/img/psyduckcomputer.png" class="rounded-avatar" alt="duck" />
      </div>
      <div id="introduction" class="col-span-4">
        <h1 class="title">Jorge Pizarro-Callejas</h1>
        <h2 class="font-bold text-3xl text-center">a.k.a. Jorgicio</h2>
        <div class="description">
          Ingeniero Informático de corazón, desde Quilpué para el mundo.
        </div>
        <div id="socials">
          <ul>
            <li v-for="social in primarySocials" :key="social.name" class="inline list-none">
              <NuxtLink :to="social.url" target="_blank">
                <UButton :icon="social.icon"
                :aria-label="social.name"
                class="social-button"></UButton>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">

  import { defineComponent, definePageMeta } from '#imports';

  export default {
    name: "index",
    layout: "frontend",
    transition: "pagina",
    data () {
      return {
        edad: 0,
        fechaNac: "1986-07-17"
      }
    },
    computed: {
      birthDate(): string {
        let strippedDate = this.fechaNac.split("-")
        let fecha = new Date(this.fechaNac)
        let mes = fecha.toLocaleString('es', {month: 'long'})
        return `${strippedDate[2]} de ${mes} de ${strippedDate[0]}`
      },
      myAge(): number {
        let today = new Date()
        let birthDate = new Date(this.fechaNac)
        let age = today.getFullYear() - birthDate.getFullYear()
        let month = today.getMonth() - birthDate.getMonth()
        this.edad = (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) ? age - 1 : age
        return this.edad
      }
    }
  };

</script>

<script lang="ts" setup>
  import { useSocials } from '~/composables/useSocials';
  const { primarySocials } = useSocials();

  definePageMeta({
    layout: "frontend",
    pageTransition: true
  });

</script>
