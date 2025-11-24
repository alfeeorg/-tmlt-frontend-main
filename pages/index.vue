<script setup>
const config = useRuntimeConfig()

const { data: homepageResponse } = await useAsyncData(
    'homepageResponse', 
    async () => {
        const homepageData = await $fetch(`/api/fetch/city?path=main`)
        return homepageData
    }
)

const dataPage = homepageResponse.value.page,
    pagetitle = dataPage?.pagetitle,
    longtitle = dataPage?.longtitle,
    seotitle = dataPage?.seo_title,
    menutitle = dataPage?.menu_title,
    description = dataPage?.description,
    seoDescription = dataPage?.seo_description,
    pagetype = dataPage.type,
    content = dataPage.content,
    categories = homepageResponse.value.categories

// Если в homepageResponse пусто перекидывает на 404
if (homepageResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой страницы не существует: /`, fatal: true })
}

definePageMeta({
    layout: "home",
})

useHead({
    htmlAttrs: { 'data-home-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full }],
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
    ogUrl: config.public.active_domain_full,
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
            }
        ]
    },
    // Разметка для страницы
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pagetitle,
        description: description,
        url: config.public.active_domain_full,
        mainEntityOfPage: config.public.active_domain_full
    }
])
</script>

<template>
    <homeSearchSection :title="longtitle" />
    <homeCategories :categories="categories" />
    <Minicart />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

.home-page {
    overflow: hidden;
}

.home-page main {
    display: flex;
    flex-direction: column;
}

.home-page {
    .header-logo {
        @media screen and (max-width: $tabletS) {
            display: flex;
        }
    }

    .header-mobile {
        @media screen and (max-width: $tabletS) {
            display: none;
        }
    }
}
</style>