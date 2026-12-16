export function useStrapi() {
  const config = useRuntimeConfig();

  const api = (path: string, query: Record<string, any> = {}) =>
    $fetch(`${config.public.strapiBaseUri}/api${path}`, {
      query,
      headers: { Authorization: `Bearer ${config.public.strapiApiToken}` }
    });

  return {
    // List articles. `categoryId` optionally filters by category.
    getArticles: (limit = 10, categoryId?: number) =>
      api('/articles', {
        populate: 'image,category',
        'pagination[pageSize]': limit,
        ...(categoryId
          ? { 'filters[category][id][$eq]': categoryId }
          : {}),
      }),

    // Single article by slug (preferred), then the autoincremental articleId,
    // then the internal numeric id as a last resort (posts missing articleId).
    // Always returns { data: <article | null> }.
    getArticle: async (id: string) => {
      const bySlug: any = await api('/articles', {
        populate: 'image,category',
        'filters[slug][$eq]': id,
      });
      if (bySlug?.data?.length) {
        return { data: bySlug.data[0] };
      }
      if (/^\d+$/.test(id)) {
        const byArticleId: any = await api('/articles', {
          populate: 'image,category',
          'filters[articleId][$eq]': Number(id),
        });
        if (byArticleId?.data?.length) {
          return { data: byArticleId.data[0] };
        }
        // Strapi v5's REST API cannot filter by the numeric id, so match it against the list.
        const list: any = await api('/articles', {
          populate: 'image,category',
          'pagination[pageSize]': 100,
        });
        const found = list?.data?.find((article: any) => article.id === Number(id));
        if (found) {
          return { data: found };
        }
      }
      return { data: null };
    },

    // All categories.
    getCategories: () => api('/categories', { populate: 'articles' }),

    // Single category by documentId.
    getCategory: (documentId: string) =>
      api(`/categories/${documentId}`, { populate: 'articles' }),
  };
}
