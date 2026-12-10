<template>
  <div id="experiencia" class="columns-grid">
    <div class="photo left-column">
      <NuxtImg src="/img/psyduckcomputer.png" class="rounded-avatar" alt="duck" />
    </div>
    <div class="right-column">
      <h1 class="title" > Habilidades y experiencia</h1>
      <article>
        He tenido experiencia desde hace más de 10 años
        en ingeniería de software, empezando por el
        desarrollo web a nivel de backend para luego pasarme
        al frontend.
        Mi stack de trabajo es el siguiente:
        <ul class="list-disc">
          <li>JavaScript (Node.js)</li>
          <li>Java</li>
          <li>Python</li>
          <li>Docker</li>
          <li>Bases de datos (PostgreSQL, MySQL)</li>
          <li>AWS para la nube.</li>
          <li>Git</li>
          <li>CI/CD (Jenkins, Gitlab CI/CD)</li>
          <li>Frameworks de JS (Vue, Angular, React)</li>
          <li>Frameworks de CSS (TailwindCSS, Bootstrap, Foundation)</li>
        </ul>
        Si quieres ver algo de mi trabajo, te invito a ver
        mi portafolio o mis repositorios en <NuxtLink to="https://github.com/jorgicio" target="_blank">GitHub</NuxtLink>.
        <p>También puedes descargar mi CV:</p>
        <UButton to="/docs/CV_Jorge_Pizarro_Callejas.pdf"
        icon="i-fa-solid-file-pdf"
        size="xl"
        >
        </UButton>
      </article>
    </div>
  </div>
</template>
<script lang="ts">

  export default {
    name: "experiencia",
    layout: "frontend",
    transition: "pagina"
  };
</script>

<script lang="ts" setup>
  import { definePageMeta } from '#imports';

  definePageMeta({
    layout: "frontend",
    layoutTransition: true
  });
</script>
