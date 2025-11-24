<script setup>
const slug = useRoute().params.slug
const config = useRuntimeConfig()

const { data: productResponse } = await useAsyncData(
    'productResponse', 
    async () => {
        const productData = $fetch(`/api/fetch/city?path=product&slug=${slug}`)
        return productData
    }
)

// Если в productResponse пусто перекидывает на 404
if (productResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такого товара не существует: /product/${slug}`, fatal: true })
}

const dataProduct = productResponse.value.product,
    pagetitle = dataProduct?.pagetitle,
    longtitle = dataProduct?.longtitle,
    seotitle = dataProduct?.seo_title,
    menutitle = dataProduct?.menu_title,
    description = dataProduct?.description,
    attributes = dataProduct.options,
    content = dataProduct.content,
    synonyms = dataProduct.synonym,
    breadcrumbs = productResponse.value.breadcrumbs,
    faqs = productResponse.value.product.faqs,
    productsRecommend = productResponse.value.recommended,
    popularCategories = productResponse.value.popular_categories

useHead({
    htmlAttrs: { 'data-single-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + 'product/' + dataProduct.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataProduct.updated_at },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandexbot', content: 'index, follow' },
    ],
})

useSeoMeta({
    title: pagetitle,
    description: description,
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    'lang': 'ru_RU',
    'icon': config.public.active_domain_full + 'favicon.ico',
    ogTitle: pagetitle,
    description: description,
    ogDescription: description,
    ogSiteName: 'ООО Титан-монолит',
    ogUrl: config.public.active_domain_full + 'product/' + dataProduct.url + '/',
    ogLocale: 'ru_RU',
    ogType: 'article',
    ogImage: dataProduct.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
    ogImageSecureUrl: dataProduct.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
    ogImageWidth: dataProduct.image?.width || 453,
    ogImageHeight: dataProduct.image?.height || 453,
    ogImageAlt: dataProduct.image?.alt || pagetitle,
    ogImageType: dataProduct.image?.type || 'image/png',
    'product:price:amount': dataProduct.price,
    'product:price:currency': 'RUB',
    'product:availability': dataProduct.in_stock === 0 ? 'out of stock' : 'instock',
    twitterLabel1: 'Цена',
    twitterData1: dataProduct.price + ' руб.',
    twitterLabel2: 'Доступность',
    twitterData2: dataProduct.in_stock === 0 ? 'Нет в наличии' : 'В наличии',
    twitterCard: 'summary_large_image',
    twitterTitle: seotitle || pagetitle,
    twitterDescription: description,
    twitterImage: dataProduct.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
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
            })),
            {
                "@type": "ListItem",
                position: breadcrumbs.length + 3,
                name: dataProduct.menu_title,
                item: config.public.active_domain_full + `product/${dataProduct.url}/`
            }
        ]
    },
    // Разметка для страницы
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pagetitle,
        description: description,
        url: config.public.active_domain_full + 'product/' + dataProduct.url + '/',
        image: dataProduct.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
        // Описание товара
        mainEntity: {
            "@type": "WebPageElement",
            name: "О товаре",
            text: dataProduct.content,
        },
    },
    // Разметка для товара
    {
        "@context": "https://schema.org",
        "@type": "Product",
        name: pagetitle,
        image: [
            dataProduct.slider.map((slide) => {
                return {
                    "@type": "ImageObject",
                    url: slide.url,
                    width: slide.width,
                    height: slide.height,
                }
            })
        ],
        description: description,
        sku: dataProduct.article,
        weight: dataProduct.package_size?.weight ? {
            "@type": "QuantitativeValue",
            value: dataProduct.package_size?.weight,
            unitText: dataProduct.package_size?.weight_unit ? dataProduct.package_size?.weight_unit : ''
        } : undefined,
        additionalProperty: attributes ? attributes.map(attribute => ({
            "@type": "PropertyValue",
            name: attribute.key,
            value: attribute.value + ' ' + attribute.unit
        })) : undefined,
        offers: {
            "@type": "Offer",
            url: config.public.active_domain_full + 'product/' + dataProduct.url + '/',
            priceCurrency: "RUB",
            price: dataProduct.price,
            itemCondition: "https://schema.org/NewCondition",
            availability: (dataProduct.count !== 0 && priceFormat(dataProduct.price) !== '0') ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            seller: {
                "@type": "Organization",
                name: "ООО Титан-монолит",
                url: config.public.active_domain_full,
                email: contacts.value.email,
                contactPoint: {
                    "@type": "ContactPoint",
                    telephone: contacts.value.phone,
                    contactType: contacts.value.name
                },
                address: {
                    "@type": "PostalAddress",
                    addressCountry: "RU",
                    streetAddress: contacts.value.adress,
                    addressLocality: contacts.value.city,
                }
            },
        },
        // Рекомендуемые товары
        isRelatedTo: productsRecommend ? productsRecommend.map(product => ({
            "@type": "Product",
            name: product.menu_title,
            url: config.public.active_domain_full + 'product/' + product.url + '/',
            image: product.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
            offers: {
                "@type": "Offer",
                priceCurrency: "RUB",
                price: product.price,
                availability: (product.count !== 0 && priceFormat(product.price) !== '0') ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            }
        })) : undefined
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

// Табы товара
const activeTab = ref('description')
const tabs = [
    { id: 'description', name: 'О товаре', hidden: !content ? true : false},
    { id: 'attributes', name: 'Характеристики', hidden: Object.keys(attributes).length === 0 },
    { id: 'delivery', name: 'Доставка', hidden: false },
    { id: 'payments', name: 'Методы оплаты', hidden: false },
]
const changeTab = (tabId) => {
    activeTab.value = tabId
}

watch(() => {
    if (!content && Object.keys(attributes).length != 0) {
        activeTab.value = 'attributes'
    } else if (!content && Object.keys(attributes).length === 0) {
        activeTab.value = 'delivery'
    } else {
        activeTab.value = 'description'
    }
})

const minQtyOrder = dataProduct.min_count
const minimalOrderPrice = computed(() => {
    if (minQtyOrder) {
        return dataProduct.price * minQtyOrder
    } else {
        return dataProduct.price
    }
})
</script>

<template>
    <div class="page-single__wrap">
        <productBreadcrumbs
            :breadcrumbs="breadcrumbs"
            :product="dataProduct"
        />
        <PageTitle>{{ longtitle }}</PageTitle>
        <ProductCommonInfo :product="dataProduct" />
        <ProductInfo
            :product="dataProduct"
            :minimalOrderPrice="minimalOrderPrice"
            :activeTab="activeTab"
            @changeTab="changeTab"
        />
        <ProductTabsButtons
            :activeTab="activeTab"
            :tabs="tabs"
            :attributes="attributes"
            :content="content"
            @changeTab="changeTab"
        />
        <ProductContent
            :activeTab="activeTab"
            :brand="dataProduct.brand"
            :attributes="attributes"
            :content="content"
            :synonyms="synonyms"
        />
        <commonRecommend :productsRecommend="productsRecommend" />
        <commonCategoriesTop :popularCategories="popularCategories" />
    </div>
    <commonForm />
    <commonFaq :faqs="faqs" />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

[data-single-page] .page-single__wrap {
    padding: 40px 0 0;
    background: $gray200;
    border-radius: 32px;

    @media screen and (max-width: $mobile) {
        padding: 0;
        background: transparent;
        border-radius: 0;
    }
}
</style>