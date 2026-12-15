<template>
  <NuxtLayout name="frontend">
    <div id="blog-container">
      <div id="sidebar" class="col-wrapper">
        <div id="categories">
          <p class="blog-title">Categorías</p>
          <div id="categories-list">
            <NuxtLayout name="categories"></NuxtLayout>
          </div>
        </div>
      </div>
      <div id="articles-container" class="col-wrapper">
        <div id="articles">
          <div
            v-if="article.image"
            id="banner"
            :data-src="api_url + article.image.url"
          >
          </div>
          <h1 class="post-title">{{ article.title }}</h1>
          <div>
            <div v-if="article.content" id="editor">
              {{ article.content }}
            </div>
            <p class="post-meta" v-if="article.publishedAt || article.author">
              <span v-if="article.author">Por {{ article.author }}</span>
              <span v-if="article.author && article.publishedAt"> · </span>
              <time v-if="article.publishedAt" :datetime="article.publishedAt">
                {{ formatDate(article.publishedAt) }}
              </time>
              <span v-if="article.category"> en {{ article.category.name }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
  import { useStrapi } from "~~/composables/useStrapi";
  import { formatDate } from "~~/composables/formatDate";

  const { getArticle } = useStrapi();

  const route = useRoute();
  const id = route.params.id; // slug if set in Strapi, otherwise incremental id

  const { data: article } = await getArticle(String(id));
  if (!article) {
    throw createError({ statusCode: 404, statusMessage: 'Artículo no encontrado', fatal: true });
  }
  const api_url = useRuntimeConfig().public.strapiBaseUri;
</script>
