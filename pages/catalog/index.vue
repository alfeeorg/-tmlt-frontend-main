<script setup>
const config = useRuntimeConfig()

const { data: catalogResponse } = await useAsyncData(
    'catalogResponse', 
    async () => {
        const catalogData = await $fetch(`/api/fetch/city?path=catalog`)
        return catalogData
    }
)

const dataPage = catalogResponse.value.page,
    pagetitle = dataPage?.pagetitle,
    longtitle = dataPage?.longtitle,
    seotitle = dataPage?.seo_title,
    menutitle = dataPage?.menu_title,
    description = dataPage?.description,
    seoDescription = dataPage?.seo_description,
    pagetype = dataPage.type,
    content = dataPage.content,
    categories = catalogResponse.value.categories
    
// Если в catalogResponse пусто перекидывает на 404
if (catalogResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой страницы не существует: /catalog`, fatal: true })
}

definePageMeta({
    layout: "default",
})

useHead({
    htmlAttrs: { 'data-catalog-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + dataPage.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataPage.updated_at },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandexbot', content: 'index, follow' },
    ],
})

useSeoMeta({
    title: seotitle || pagetitle,
    description: description || seoDescription,
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    'lang': 'ru_RU',
    'icon': config.public.active_domain_full + 'favicon.ico',
    ogTitle: seotitle || pagetitle,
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

useJsonld(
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
                name: "Каталог",
                item: config.public.active_domain_full + "catalog/"
            },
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
)
</script>

<template>
    <Breadcrumbs :data="dataPage" />
    <PageTitle>{{ longtitle }}</PageTitle>
    <section class="catalog-wrap">
        <div class="container">
            <div class="catalog">
                <catalogItem :categories="categories" />
            </div>
        </div>
    </section>
    <commonForm :formClasses="'pt-40'" :blockClasses="'bg-color-gray400'" />
</template>

<style lang="scss">
    @import '@/assets/styles/mixins/_vars.scss';
    [data-catalog-page] main {
        padding: 40px 0;
        background: $gray200;
        border-radius: 32px;
        @media screen and (max-width: $mobile) {
            padding: 20px 0;
            border-radius: 0;
        }
    }
</style>