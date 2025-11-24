<script setup>
import { useCartStore } from '/stores/cart'
const slug = useRoute().params.category
const config = useRuntimeConfig()

const { data: priceCategoryResponse } = await useAsyncData(
    'priceCategoryResponse', 
    async () => {
        const categoryData = $fetch(`/api/fetch/city?path=price_category&slug=${slug}`)
        return categoryData
    }
)

// Если в priceCategoryResponse пусто перекидывает на 404
if (priceCategoryResponse.value.status === 404) {
    throw createError({ statusCode: 404, message: `Такой категории цен не существует: /prices/${slug}`, fatal: true })
}

const dataCategory = priceCategoryResponse.value,
    pagetitle = dataCategory?.pagetitle,
    longtitle = dataCategory?.longtitle,
    seotitle = dataCategory?.seo_title,
    menutitle = dataCategory?.menu_title,
    description = dataCategory?.description,
    seoDescription = dataCategory?.seo_description,
    topContent = dataCategory?.top_content ? dataCategory?.top_content : '',
    content = dataCategory?.content ? dataCategory?.content : '',
    faqs = dataCategory?.faqs ? dataCategory?.faqs : '',
    products = dataCategory.products

useHead({
    htmlAttrs: { 'data-prices-products-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full + 'prices/' + dataCategory.url + '/' }],
    meta: [
        { property: 'og:updated_time', content: dataCategory.updated_at },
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
    ogUrl: config.public.active_domain_full + 'prices/' + dataCategory.url + '/',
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
                name: "Цены",
                item: config.public.active_domain_full + "prices/"
            },
            {
                "@type": "ListItem",
                position: 3,
                name: dataCategory.menu_title,
                item: config.public.active_domain_full + "prices/" + dataCategory.url + "/"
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

const cartStore = useCartStore()
const isItemAdded = (itemId) => {
    const item = cartStore.productsCart.find((item) => item.id === itemId)
    return item && item.isAdded
}
</script>

<template>
    <pricesBreadcrumbs :data="dataCategory" />
    <pricesPageTitle :topContent="topContent">{{ longtitle }}</pricesPageTitle>
    <section class="prices-products__wrap mb-40">
        <div class="container">
            <div class="prices-products__empty" v-if="!products.length">
                <span>В данной категории нет товаров</span>
            </div>
            <div class="prices-products d-flex f-column gap-12" v-else>
                <div class="prices-products__list_headings d-flex f-row a-center gap-20 pt-10 pb-10 mob-gap-10 pr-20 mob-pr-0 pl-20 mob-pl-24">
                    <div class="d-flex a-center j-start w-100 flex-1">
                        <span class="text-s">Название</span>
                    </div>
                    <div class="d-flex a-center j-center w-100 mxw-118px mob-mxw-72px">
                        <span class="text-s">Ед. измерения</span>
                    </div>
                    <div class="d-flex a-center j-center w-100 mxw-118px mob-mxw-72px">
                        <span class="text-s">Цена</span>
                    </div>
                </div>
                <div class="prices-products__list">
                    <div
                        v-for="product in products"
                        :key="product.id"
                        class="prices-products__list_item border-radius-8 d-flex f-row a-center gap-20 mob-gap-10 pt-4 mob-pt-8 pb-4 mob-pb-8 pl-20 mob-pl-24 pr-20 mob-pr-24"
                    >
                        <div class="prices-products__list_item_info d-flex f-row mob-f-column flex-1 gap-8">
                            <NuxtLink
                                :to="`/product/${product.url}/`"
                                class="text-m mob-text-s color-hover-primary"
                                :title="product.card_title ? product.card_title.split(',').join(', ') : product.menu_title.split(',').join(', ')"
                            >
                                {{ product.seo_title ? product.seo_title.split(',').join(', ') : product.menu_title.split(',').join(', ') }}
                            </NuxtLink>
                            <div class="prices-products__addtocart_mob w-100 mxw-98px d-none mob-d-flex">
                                <template v-if="product.price === '0.00' || !product.price">
                                    <PopupCallback
                                        :buttonText="'С завода'"
                                        :popupTitle='`Заказать ${ product.seo_title ? product.seo_title.toLowerCase().split(",").join(", ") : product.menu_title.toLowerCase().split(",").join(", ") } с завода`'
                                        :popupType="'from-factory'"
                                        :popupInfo="`Заказать с завода: ${product.menu_title}`"
                                        :buttonClass="'products-item__addtocart button-s pre w-100 h-36px pt-6 pb-6 pl-18 pr-18'"
                                    />
                                </template>
                                <template v-else>
                                    <template v-if="!isItemAdded(product.id)">
                                        <button
                                            @click="cartStore.itemAddCartCategory(product)"
                                            class="products-item__addtocart button-s pre h-36px pt-6 pb-6 pl-18 pr-18"
                                        >
                                            <template v-if="product.min_count > 1">Заказать от {{ product.min_count }}&nbsp;{{ product.unit }}</template>
                                            <template v-else>Заказать</template>
                                        </button>
                                    </template>
                                    <template v-else>
                                        <div class="products-item__addcart_wrap_added w-100 d-flex f-row">
                                            <template
                                                v-for="cartItem in cartStore.productsCart"
                                                :key="cartItem.id"
                                            >
                                                <div
                                                    class="counter custom-counter bg-color-gray500 h-36px"
                                                    v-if="cartItem.id === product.id"
                                                >
                                                    <button
                                                        @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity - (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                                        class="custom-counter__minus"
                                                    >
                                                        <svg>
                                                            <use xlink:href="/sprite.svg#sprite--minus"></use>
                                                        </svg>
                                                    </button>
                                                    <input
                                                        class="w-100"
                                                        type="number"
                                                        min="0"
                                                        max="1000000"
                                                        placeholder="1"
                                                        readonly
                                                        :value="cartItem.quantity"
                                                        @input="cartStore.itemQtyChange(cartItem.id, $event.target.value)"
                                                    >
                                                    <button
                                                        @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity + (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                                        class="custom-counter__plus"
                                                    >
                                                        <svg>
                                                            <use xlink:href="/sprite.svg#sprite--plus"></use>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </template>
                                        </div>
                                    </template>
                                </template>
                            </div>
                        </div>
                        <div class="prices-products__interactive d-flex f-row a-center gap-20 mob-gap-10">
                            <div class="prices-products__addtocart w-100 mxw-98px mob-d-none">
                                <template v-if="product.price === '0.00' || !product.price">
                                    <PopupCallback
                                        :buttonText="'С завода'"
                                        :popupTitle='`Заказать ${product.menu_title.toLowerCase()} с завода`'
                                        :popupType="'from-factory'"
                                        :popupInfo="`Заказать с завода: ${product.menu_title}`"
                                        :buttonClass="'products-item__addtocart button-s pre w-100 h-36px pt-6 pb-6 pl-18 pr-18'"
                                    />
                                </template>
                                <template v-else>
                                    <template v-if="!isItemAdded(product.id)">
                                        <button
                                            @click="cartStore.itemAddCartCategory(product)"
                                            class="products-item__addtocart button-s pre h-36px pt-6 pb-6 pl-18 pr-18"
                                        >
                                            <template v-if="product.min_count > 1">Заказать от {{ product.min_count }}&nbsp;{{ product.unit || 'шт' }}</template>
                                            <template v-else>Заказать</template>
                                        </button>
                                    </template>
                                    <template v-else>
                                        <div class="products-item__addcart_wrap_added d-flex f-row">
                                            <template
                                                v-for="cartItem in cartStore.productsCart"
                                                :key="cartItem.id"
                                            >
                                                <div
                                                    class="counter custom-counter bg-color-gray500 h-36px"
                                                    v-if="cartItem.id === product.id"
                                                >
                                                    <button
                                                        @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity - (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                                        class="custom-counter__minus"
                                                    >
                                                        <svg>
                                                            <use xlink:href="/sprite.svg#sprite--minus"></use>
                                                        </svg>
                                                    </button>
                                                    <input
                                                        class="w-100"
                                                        type="number"
                                                        min="0"
                                                        max="10000"
                                                        placeholder="1"
                                                        readonly
                                                        :value="cartItem.quantity"
                                                        @input="cartStore.itemQtyChange(cartItem.id, $event.target.value)"
                                                    >
                                                    <button
                                                        @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity + (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                                        class="custom-counter__plus"
                                                    >
                                                        <svg>
                                                            <use xlink:href="/sprite.svg#sprite--plus"></use>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </template>
                                        </div>
                                    </template>
                                </template>
                            </div>
                            <div class="prices-products__count d-flex a-center j-center w-100 mw-118px mob-mw-54px mxw-118px mob-mxw-54px">
                                <!-- <span class="text-m mob-text-s">{{ product.count ? product.count : 0 }}</span> -->
                                <span class="text-m mob-text-s">{{ product.unit || 'шт' }}</span>
                            </div>
                            <div class="prices-products__price d-flex a-center j-center w-100 mw-118px mob-mw-54px mxw-118px mob-mxw-72px">
                                <template v-if="product.price === '0.00' || !product.price">
                                    <span class="title-h5 mob-text-s">По запросу</span>
                                </template>
                                <template v-else>
                                    <span class="title-h5 mob-text-s">{{ priceFormat(product.price) }}&nbsp;₽</span>
                                </template>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <pricesContent :content="content"/>
    <commonForm :formClasses="'p-0'" :blockClasses="'bg-color-gray400'" />
    <commonFaq :faqs="faqs" />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

[data-prices-products-page] main {
    padding: 40px 0;
    background: $gray200;
    border-radius: 32px;
}
</style>