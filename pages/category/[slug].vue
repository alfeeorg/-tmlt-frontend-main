<script setup>
const slug = useRoute().params.slug
const config = useRuntimeConfig()

const { data: categoryData } = await useAsyncData(
    'categoryData', 
    async () => {
        const categoryResponse = await $fetch(`/api/fetch/city?path=category&slug=${slug}`)
        return categoryResponse
    }
)

const dataCategory = categoryData.value.category,
    pagetitle = dataCategory?.pagetitle,
    longtitle = dataCategory?.longtitle,
    seotitle = dataCategory?.seo_title,
    menutitle = dataCategory?.menu_title,
    description = dataCategory?.description,
    seoDescription = dataCategory?.seo_description,
    content = dataCategory?.content,
    faqs = dataCategory?.faqs,
    breadcrumbs = categoryData.value.breadcrumbs,
    menuSubcategories = categoryData.value.menu,
    productsRecommend = categoryData.value.recommendated

// Если в categoryData пусто перекидывает на 404
if (categoryData.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой категории не существует: /category/${slug}`, fatal: true })
}

useHead({
    htmlAttrs: { 'data-category-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + 'category/' + dataCategory.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataCategory.updated_at },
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
    ogUrl: config.public.active_domain_full + 'category/' + dataCategory.url + '/',
    ogLocale: 'ru_RU',
    ogType: 'article',
    ogImage: dataCategory.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
    ogImageSecureUrl: dataCategory.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
    ogImageWidth: dataCategory.image?.width || 453,
    ogImageHeight: dataCategory.image?.height || 453,
    ogImageAlt: dataCategory.image?.alt || pagetitle,
    ogImageType: dataCategory.image?.type || 'image/png',
    twitterCard: 'summary_large_image',
    twitterTitle: seotitle || pagetitle,
    twitterDescription: description || seoDescription,
    twitterImage: dataCategory.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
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
                name: "Каталог",
                item: config.public.active_domain_full + "catalog/"
            },
            ...breadcrumbs.map((breadcrumb, index) => ({
                "@type": "ListItem",
                position: index + 3,
                name: breadcrumb.menu_title,
                item: config.public.active_domain_full + `category/${breadcrumb.url}/`
            }))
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
    <categoryBreadcrumbs 
        :breadcrumbs="breadcrumbs" 
        :category="dataCategory" 
    />
    <PageTitle>{{ longtitle }}</PageTitle>
    <!-- <categoryPdf :category="dataCategory" /> -->
    <categorySubSlider :category="dataCategory" />
    <categoryFastLinks />
    <categoryWrapper
        :category="dataCategory"
        :menuSubcategories="menuSubcategories"
        :content="content"
    />
    <commonForm />
    <commonContent 
        :content="content" 
        :category="dataCategory"
    />
    <commonFaq :faqs="faqs" />
    <commonRecommend :productsRecommend="productsRecommend" />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

[data-category-page] main {
    padding: 40px 0;

    @media screen and (max-width: $mobile) {
        padding: 12px 0 0;
    }
}
</style>