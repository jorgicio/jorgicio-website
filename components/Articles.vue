<template>
  <div>
    <div v-for="article in Articles" :key="article.id">
      <div>
        <div v-if="article.image">
          <img
            :src="api_url + article.image.url"
            alt=""
            height="100"
          />
        </div>
        <div>
          <p class="category" v-if="article.category">
            {{ article.category.name }}
          </p>
          <p class="post-title">
            <router-link :to="{ name: 'blog-articles-id', params: { id: article.slug || article.articleId || article.id } }">{{ article.title }}</router-link>
          </p>
          <p class="post-meta" v-if="article.publishedAt || article.author">
            <span v-if="article.author">Por {{ article.author }}</span>
            <span v-if="article.author && article.publishedAt"> · </span>
            <time v-if="article.publishedAt" :datetime="article.publishedAt">
              {{ formatDate(article.publishedAt) }}
            </time>
          </p>
          <p class="excerpt">
            {{ (article.content || '').substring(0,150) }}...
            <router-link class="read-more" :to="{ name: 'blog-articles-id', params: { id: article.slug || article.articleId || article.id } }">Leer más</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from '#imports';
import { computed } from 'vue';
import { formatDate } from '~~/composables/formatDate';

const props = defineProps({
  articles: {
    type: Array,
    default: () => [],
  },
});

const api_url = useRuntimeConfig().public.strapiBaseUri;

const Articles = computed(() => props.articles.slice(0, props.articles.length));
const leftArticlesCount = computed(() => Math.ceil(props.articles.length / 5));
const leftArticles = computed(() => props.articles.slice(0, leftArticlesCount.value));
const rightArticles = computed(() => props.articles.slice(leftArticlesCount.value, props.articles.length));
</script>
