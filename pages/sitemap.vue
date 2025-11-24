<script setup>
const config = useRuntimeConfig()

const { data: htmlSitemapResponse } = await useAsyncData(
    'htmlSitemapResponse', 
    async () => {
        const htmlSitemap = await $fetch(`/api/fetch/city?path=static/sitemap`)
        return htmlSitemap
    }
)

const dataPage = htmlSitemapResponse.value,
    pagetitle = dataPage?.pagetitle,
    longtitle = dataPage?.longtitle,
    seotitle = dataPage?.seo_title,
    menutitle = dataPage?.menu_title,
    description = dataPage?.description,
    seoDescription = dataPage?.seo_description,
    pagetype = dataPage.type,
    content = dataPage.content
    
// Если в htmlSitemapResponse пусто перекидывает на 404
if (htmlSitemapResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой страницы не существует: /sitemap`, fatal: true })
}

useHead({
    htmlAttrs: { 'data-sitemap-page': true },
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

const { data: sitemapStaticResponse } = await useAsyncData(
    'sitemapStaticResponse', 
    async () => {
        const data = await $fetch(`/api/fetch/city?path=sitemap_static`)
        return data
    }
)
const { data: sitemapCategoriesResponse } = await useAsyncData(
    'sitemapCategoriesResponse', 
    async () => {
        const data = await $fetch(`/api/fetch/city?path=sitemap_categories&params=limit=3000`)
        return data
    }
)
const { data: sitemapPricesResponse } = await useAsyncData(
    'sitemapPricesResponse', 
    async () => {
        const data = await $fetch(`/api/fetch/city?path=sitemap_price_categories&params=limit=3000`)
        return data
    }
)
const { data: sitemapProductsResponse } = await useAsyncData(
    'sitemapProductsResponse', 
    async () => {
        const data = await $fetch(`/api/fetch/city?path=sitemap_products&params=limit=1000`)
        return data
    }
)

const pages = sitemapStaticResponse.value
const categories = sitemapCategoriesResponse.value
const prices = sitemapPricesResponse.value
const products = sitemapProductsResponse.value


// Для страниц
const sortedPages = pages.sort((a, b) => a.menu_title.localeCompare(b.menu_title))
const pagesStartingWithLetter = (letter) => {
  return sortedPages.filter(page => page.menu_title.charAt(0) === letter)
}
const pagesUniqueFirstLetters = Array.from(new Set(sortedPages.map(page => page.menu_title.charAt(0))));

// Для цен
const sortedPrices = prices.sort((a, b) => a.menu_title.localeCompare(b.menu_title))
const pricesStartingWithLetter = (letter) => {
  return sortedPrices.filter(price => price.menu_title.charAt(0) === letter)
}
const pricesUniqueFirstLetters = Array.from(new Set(sortedPrices.map(price => price.menu_title.charAt(0))));

// Для категорий
const sortedCategories = categories.sort((a, b) => a.menu_title.localeCompare(b.menu_title))
const categoriesStartingWithLetter = (letter) => {
  return sortedCategories.filter(category => category.menu_title.charAt(0) === letter)
}
const categoriesUniqueFirstLetters = Array.from(new Set(sortedCategories.map(category => category.menu_title.charAt(0))));

// Для продуктов
const sortedProducts = products.sort((a, b) => a.menu_title.localeCompare(b.menu_title))
const productsStartingWithLetter = (letter) => {
  return sortedProducts.filter(product => product.menu_title.charAt(0) === letter)
}
const productsUniqueFirstLetters = Array.from(new Set(sortedProducts.map(product => product.menu_title.charAt(0))));
</script>

<template>
    <Breadcrumbs :data="dataPage" />
    <PageTitle>{{ longtitle }}</PageTitle>

    <section class="sitemap-wrap">
        <div class="container">

            <div class="sitemap-nav d-flex f-column gap-16 mt-24">
                <div class="sitemap-nav__item d-flex f-row a-center gap-12">
                    <span @click="scrollToElement('pages')" class="text-m cup color-hover-primary">Страницы:</span>
                    <div v-for="letter in pagesUniqueFirstLetters" :key="letter" class="d-flex f-row gap-12">
                        <span @click="scrollToElement(`page-${transliterate(letter)}`)" class="text-m--bold color-primary color-hover-gray900 d-block p-5 cup" :title="letter">{{ letter }}</span>
                    </div>
                </div>
                <div class="sitemap-nav__item d-flex f-row a-center gap-12">
                    <span @click="scrollToElement('categories')" class="text-m cup color-hover-primary">Категории:</span>
                    <div v-for="letter in categoriesUniqueFirstLetters" :key="letter" class="d-flex f-row gap-12">
                        <span @click="scrollToElement(`categories-${transliterate(letter)}`)" class="text-m--bold color-primary color-hover-gray900 d-block p-5 cup" :title="letter">{{ letter }}</span>
                    </div>
                </div>
                <div class="sitemap-nav__item d-flex f-row a-center gap-12">
                    <span @click="scrollToElement('products')" class="text-m cup color-hover-primary">Товары:</span>
                    <div v-for="letter in productsUniqueFirstLetters" :key="letter" class="d-flex f-row gap-12">
                        <span @click="scrollToElement(`products-${transliterate(letter)}`)" class="text-m--bold color-primary color-hover-gray900 d-block p-5 cup" :title="letter">{{ letter }}</span>
                    </div>
                </div>
                <div class="sitemap-nav__item d-flex f-row a-center gap-12">
                    <span @click="scrollToElement('prices')" class="text-m cup color-hover-primary">Цены:</span>
                    <div v-for="letter in pricesUniqueFirstLetters" :key="letter" class="d-flex f-row gap-12">
                        <span @click="scrollToElement(`prices-${transliterate(letter)}`)" class="text-m--bold color-primary color-hover-gray900 d-block p-5 cup" :title="letter">{{ letter }}</span>
                    </div>
                </div>
            </div>

            <div class="sitemap d-flex f-column gap-48 mt-24">

                <div class="sitemap-item sitemap-categories d-flex f-column gap-12">
                    <h2 class="title-h3" id="pages">Страницы</h2>
                    <div v-for="letter in pagesUniqueFirstLetters" :key="letter" class="sitemap-item__block">
                        <span 
                            class="sitemap-item__letter title-h4 color-primary d-block w-maxc pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24"
                            :id="`page-${transliterate(letter)}`"
                        >
                            {{ letter }}
                        </span>
                        <div class="sitemap-item__list">
                            <div v-for="item in pagesStartingWithLetter(letter)" :key="item.id" class="sitemap-item__list_item border-radius-10 pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">
                                <NuxtLink :to="item.url === 'index' ? '/' : `/${item.url}/`" class="text-m color-hover-primary" :title="item.card_title ? item.card_title : item.menu_title">{{ item.menu_title }}</NuxtLink>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sitemap-item sitemap-categories d-flex f-column gap-12">
                    <h2 class="title-h3" id="categories">Категории</h2>
                    <div v-for="letter in categoriesUniqueFirstLetters" :key="letter" class="sitemap-item__block">
                        <span 
                            class="sitemap-item__letter title-h4 color-primary d-block w-maxc pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24"
                            :id="`categories-${transliterate(letter)}`"
                        >
                            {{ letter }}
                        </span>
                        <div class="sitemap-item__list">
                            <div v-for="item in categoriesStartingWithLetter(letter)" :key="item.id" class="sitemap-item__list_item border-radius-10 pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">
                                <NuxtLink :to="`/category/${item.url}/`" class="text-m color-hover-primary" :title="item.card_title ? item.card_title : item.menu_title">{{ item.menu_title }}</NuxtLink>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sitemap-item sitemap-categories d-flex f-column gap-12">
                    <h2 class="title-h3" id="products">Товары</h2>
                    <div v-for="letter in productsUniqueFirstLetters" :key="letter" class="sitemap-item__block">
                        <span 
                            class="sitemap-item__letter title-h4 color-primary d-block w-maxc pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24"
                            :id="`products-${transliterate(letter)}`"
                        >
                            {{ letter }}
                        </span>
                        <div class="sitemap-item__list">
                            <div v-for="item in productsStartingWithLetter(letter)" :key="item.id" class="sitemap-item__list_item border-radius-10 pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">
                                <NuxtLink :to="`/product/${item.url}/`" class="text-m color-hover-primary" :title="item.card_title ? item.card_title : item.menu_title">{{ item.menu_title }}</NuxtLink>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sitemap-item sitemap-categories d-flex f-column gap-12">
                    <h2 class="title-h3" id="prices">Цены</h2>
                    <div v-for="letter in pricesUniqueFirstLetters" :key="letter" class="sitemap-item__block">
                        <span 
                            class="sitemap-item__letter title-h4 color-primary d-block w-maxc pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24"
                            :id="`prices-${transliterate(letter)}`"
                        >
                            {{ letter }}
                        </span>
                        <div class="sitemap-item__list">
                            <div v-for="item in pricesStartingWithLetter(letter)" :key="item.id" class="sitemap-item__list_item border-radius-10 pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">
                                <NuxtLink :to="`/prices/${item.url}/`" class="text-m color-hover-primary" :title="item.card_title ? item.card_title : item.menu_title">Цены на {{ item.menu_title }}</NuxtLink>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
.sitemap {
    &-item {
        &__block {
            width: 100%;
            max-width: 670px;
        }
        &__list_item {
                background: $gray400;
            &:nth-child(2n) {
                background: transparent;
            }
        }
    }
}
</style>