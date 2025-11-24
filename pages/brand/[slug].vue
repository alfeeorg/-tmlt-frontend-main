<script setup>
const slug = useRoute().params.slug
const config = useRuntimeConfig()

const { data: brandData } = await useAsyncData(
    'brandData', 
    async () => {
        const brandResponse = await $fetch(`/api/fetch/city?path=brand&slug=${slug}`)
        return brandResponse
    }
)

const dataBrand = brandData.value.brand,
    pagetitle = dataBrand?.pagetitle,
    longtitle = dataBrand?.longtitle,
    seotitle = dataBrand?.seo_title,
    menutitle = dataBrand?.menu_title,
    description = dataBrand?.description,
    seoDescription = dataBrand?.seo_description,
    content = dataBrand?.content,
    faqs = dataBrand?.faqs,
    productsRecommend = brandData.value.recommendated

// Если в brandData пусто перекидывает на 404
if (brandData.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такого бренда  не существует: /brand/${slug}`, fatal: true })
}

useHead({
    htmlAttrs: { 'data-brand-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + 'brand/' + dataBrand.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataBrand.updated_at },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandexbot', content: 'index, follow' },
    ],
})

useSeoMeta({
    title: pagetitle,
    description: description || seoDescription,
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    'lang': 'ru_RU',
    'icon': config.public.active_domain_full + 'favicon.ico',
    ogTitle: pagetitle,
    description: description || seoDescription,
    ogDescription: description || seoDescription,
    ogSiteName: 'ООО Титан-монолит',
    ogUrl: config.public.active_domain_full + 'brand/' + dataBrand.url + '/',
    ogLocale: 'ru_RU',
    ogType: 'article',
    ogImage: dataBrand.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
    ogImageSecureUrl: dataBrand.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
    ogImageWidth: dataBrand.image?.width || 453,
    ogImageHeight: dataBrand.image?.height || 453,
    ogImageAlt: dataBrand.image?.alt || pagetitle,
    ogImageType: dataBrand.image?.type || 'image/png',
    twitterCard: 'summary_large_image',
    twitterTitle: seotitle || pagetitle,
    twitterDescription: description || seoDescription,
    twitterImage: dataBrand.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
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
                name: menutitle,
                item: config.public.active_domain_full + `brand/${dataBrand.url}/`
            },
        ]
    },
    // Разметка для FAQ
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        name: "Часто задаваемые вопросы",
        mainEntity: faqs ? faqs.map(faq => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer    
            }
        })) : undefined
    }
])
</script>

<template>
    <brandBreadcrumbs :data="dataBrand" />
    <PageTitle>{{ longtitle }}</PageTitle>
    <categoryFastLinks />
    <brandWrapper
        :brand="dataBrand"
        :content="content"
    />
    <commonForm />
    <commonContent 
        :content="content" 
        :category="dataBrand"
    />
    <commonFaq :faqs="faqs" />
    <commonRecommend :productsRecommend="productsRecommend" />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

[data-brand-page] main {
    padding: 40px 0;

    @media screen and (max-width: $mobile) {
        padding: 12px 0 0;
    }
}
</style>