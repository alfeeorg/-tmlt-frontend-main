<script setup>
const config = useRuntimeConfig()

const { data: pageResponse } = await useAsyncData(
    'pageResponse', 
    async () => {
        const pageData = $fetch(`/api/fetch/city?path=static/prices`)
        return pageData
    }
)

const dataPage = pageResponse.value,
    pagetitle = dataPage?.pagetitle,
    longtitle = dataPage?.longtitle,
    seotitle = dataPage?.seo_title,
    menutitle = dataPage?.menu_title,
    description = dataPage?.description,
    seoDescription = dataPage?.seo_description,
    pagetype = dataPage.type,
    content = dataPage.content

// Если в pageResponse пусто перекидывает на 404
if (pageResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой страницы не существует: /prices`, fatal: true })
}

useHead({
    htmlAttrs: { 'data-prices-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + dataPage.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataPage.updated_at },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandexbot', content: 'index, follow' },
    ],
})

useSeoMeta({
    title: seotitle || longtitle,
    description: description || seoDescription,
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    'lang': 'ru_RU',
    'icon': config.public.active_domain_full + 'favicon.ico',
    ogTitle: seotitle || longtitle,
    description: description || seoDescription,
    ogDescription: description || seoDescription,
    ogSiteName: 'ООО Титан-монолит',
    ogImage: config.public.active_domain_full + 'tmlt-plug.png',
    ogImageSecureUrl: config.public.active_domain_full + 'tmlt-plug.png',
    ogImageWidth: 453,
    ogImageHeight: 453,
    ogImageAlt: seotitle || pagetitle,
    ogImageType: 'image/png',
    ogUrl: config.public.active_domain_full + dataPage.url + '/',
    ogLocale: 'ru_RU',
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: seotitle || pagetitle,
    twitterDescription: description || seoDescription,
    twitterImage: config.public.active_domain_full + 'tmlt-plug.png',
    mobileWebAppCapable: 'yes',
    applicationName: 'ООО Титан-монолит',
    themeColor: '#ffffff',
    appleMobileWebAppTitle: 'ООО Титан-монолит',
    appleMobileWebAppCapable: 'yes',
    appleMobileWebAppStatusBarStyle: 'default',
})

useJsonld([
    // Разметка для breadcrumbs
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Главная",
                item: config.public.active_domain_full
            },
            {
                "@type": "ListItem",
                position: 2,
                name: dataPage.menu_title,
                item: config.public.active_domain_full + `/${dataPage.url}/`
            }
        ]
    },
    // Разметка для страницы
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pagetitle,
        description: description,
        url: config.public.active_domain_full + dataPage.url + '/',
        mainEntityOfPage: config.public.active_domain_full + dataPage.url + '/'
    }
])

const { data: priceCategoriesResponse } = await useAsyncData(
    'priceCategoriesResponse', 
    async () => {
        const categoriesData = $fetch(`/api/fetch/city?path=price_categories`)
        return categoriesData
    }
)

const sortedCategories = priceCategoriesResponse.value.sort((a, b) => a.menu_title.localeCompare(b.menu_title))
const categoriesStartingWithLetter = (letter) => {
  return sortedCategories.filter(category => category.menu_title.charAt(0) === letter)
}
const uniqueFirstLetters = Array.from(new Set(sortedCategories.map(category => category.menu_title.charAt(0))))
</script>

<template>
    <Breadcrumbs :data="dataPage"></Breadcrumbs>
    <PageTitle>{{ longtitle }}</PageTitle>
    <PageSubTitle>Упрощенный каталог в виде таблицы с возможностью скачивать цены в PDF формате</PageSubTitle>
    <section class="prices-categories__wrap">
        <div class="container">
        <div class="prices-categories d-flex f-column gap-12">
            <div v-for="letter in uniqueFirstLetters" :key="letter" class="prices-categories__block">
                <span class="prices-categories__letter title-h4 color-primary d-block w-maxc pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">{{ letter }}</span>
                <div class="prices-categories__list">
                    <div v-for="cat in categoriesStartingWithLetter(letter)" :key="cat.id" class="prices-categories__list_item border-radius-10 pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">
                        <NuxtLink :to="`/prices/${cat.url}/`" class="text-m color-hover-primary" :title="cat.card_title ? cat.card_title : cat.menu_title">{{ cat.pagetitle }}</NuxtLink>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </section>
    <commonForm :formClasses="'pt-40'" :blockClasses="'bg-color-gray400'" />
</template>

<style lang="scss">
    @import '@/assets/styles/mixins/_vars.scss';
    [data-prices-page] main {
        padding: 40px 0;
        background: $gray200;
        border-radius: 32px;
    }
</style>