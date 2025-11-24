<script setup>
import pagesContacts from '~/components/pages/Contacts.vue'
import pagesStatic from '~/components/pages/Static.vue'

const slug = useRoute().params.slug
const config = useRuntimeConfig()

const { data: pageResponse } = await useAsyncData(
    'pageResponse', 
    async () => {
        const pageData = await $fetch(`/api/fetch/city?path=static&slug=${slug}`)
        return pageData
    }
)

// Если в pageResponse пусто перекидывает на 404
if (pageResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой страницы не существует: /${slug}`, fatal: true })
}

const dataPage = pageResponse.value,
    pagetitle = dataPage?.pagetitle,
    longtitle = dataPage?.longtitle,
    seotitle = dataPage?.seo_title,
    menutitle = dataPage?.menu_title,
    description = dataPage?.description,
    seoDescription = dataPage?.seo_description,
    pagetype = dataPage.type,
    content = dataPage.content

useHead({
    htmlAttrs: { 'data-static-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + dataPage.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataPage.updated_at },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandexbot', content: 'index, follow' },
    ],
})

useSeoMeta({
    title: seotitle ? seotitle + ' — Титан-монолит' : pagetitle + ' — Титан-монолит',
    description: description || seoDescription,
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    'lang': 'ru_RU',
    'icon': config.public.active_domain_full + 'favicon.ico',
    ogTitle: seotitle ? seotitle + ' — Титан-монолит' : pagetitle + ' — Титан-монолит',
    description: description || seoDescription,
    ogDescription: description || seoDescription,
    ogSiteName: 'ООО Титан-монолит',
    ogImage: config.public.active_domain_full + 'tmlt-plug.png',
    ogImageSecureUrl: config.public.active_domain_full + 'tmlt-plug.png',
    ogImageWidth: 453,
    ogImageHeight: 453,
    ogImageAlt: seotitle ? seotitle + ' — Титан-монолит' : pagetitle + ' — Титан-монолит',
    ogImageType: 'image/png',
    ogUrl: config.public.active_domain_full + dataPage.url + '/',
    ogLocale: 'ru_RU',
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: seotitle ? seotitle + ' — Титан-монолит' : pagetitle + ' — Титан-монолит',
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
</script>

<template>
    <Breadcrumbs :data="dataPage" />
    <PageTitle>{{ longtitle }}</PageTitle>
    <component
        v-if="pagetype === 'contacts'"
        :is="pagesContacts"
    />
    <component
        v-if="pagetype === 'static'"
        :is="pagesStatic"
        :content="content"
    />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

[data-static-page] main {
    padding: 40px 0;
    background: $gray200;
    border-radius: 32px;

    @media screen and (max-width: $mobile) {
        padding: 24px 0 0;
        border-radius: 0;
    }

    .requisites {
        margin-top: 32px;

        &-item {
            &:nth-child(2),
            &:nth-child(3),
            &:nth-child(4),
            &:nth-child(7),
            &:nth-child(8),
            &:nth-child(9) {
                flex: 1;
            }
        }
    }
}</style>