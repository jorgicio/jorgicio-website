<template>
  <div class="columns-grid">
    <div class="photo left-column">
      <NuxtImg src="/img/guruguru.png" class="rounded-avatar" alt="guruguru" />
    </div>
    <section id="about" class="right-column">
      <h1 class="title">Sobre mí</h1>
      <article class="paragraph">
      Titulado de Ingeniería en ejecución en informática
      de la Universidad Técnica Federico Santa María.
      Ingeniero de software orientado al desarrollo web,
      DevOps y arquitectura en la nube.
      Actualmente viviendo en Quilpué.

      En mis ratos libres, hago streams en Twitch y Kick
      cuando me da la gana (generalmente los fines de semana).

      Además, me gustan los gatos.
      </article>
    </section>
  </div>
</template>
<script lang="ts">
export default {
  name: "about",
  layout: "frontend",
  transition: "pagina"
};
</script>

<script setup lang="ts">
  import { definePageMeta } from '#imports';

  definePageMeta({
    layout: "frontend",
    layoutTransition: true
  });

</script>
