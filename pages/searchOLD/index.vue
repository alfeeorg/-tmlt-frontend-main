<script setup>
const slug = useRoute().params.category
const config = useRuntimeConfig()
// const { data: category } = await useFetch(() => `/api/categories`, {
//     baseURL: config.public.API_URL,
//     // headers: { "Authorization": "bearer " + config.API_TOKEN },
//     // query: { "filters\[Slug\][$eq]": slug, "populate": "Childs" }
//     query: { "filters\[Slug\][$eq]": slug, "populate": "Childs" }
// })

// let dataCategory = category.value.data[0],
//     categoryTitle = dataCategory.attributes.Title,
//     categoryName = dataCategory.attributes.Name

useHead({
    htmlAttrs: { 'data-search-page': true },
    title: 'Результаты поиска',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Результаты поиска' },
        { name: 'description', content: 'Результаты поиска' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Результаты поиска',
        },
    ],
})

</script>

<template>
    <categoryBreadcrumbs>Результаты поиска по запросу:</categoryBreadcrumbs>
    <PageTitle>Результаты поиска по запросу:</PageTitle>
</template>

<style lang="scss">
    [data-search-page] main {
        padding: 40px 0;
    }
</style>