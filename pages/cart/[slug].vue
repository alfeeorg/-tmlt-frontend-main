<script setup>
import { useCartStore } from '/stores/cart'

const config = useRuntimeConfig(),
    slug = useRoute().params.slug,
    cartStore = useCartStore(),
    img = useImage()

definePageMeta({
    layout: "minimal",
})

useHead({
    htmlAttrs: { 'data-cart-page': true },
    title: 'Корзина',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Корзина' },
        { name: 'description', content: 'Корзина' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Корзина',
        },
    ],
})

const { data: cartShareResponse } = await useAsyncData(
    'cartShareResponse', 
    async () => {
        const categoriesData = $fetch(`/api/fetch/common?path=basket&param=${slug}`)
        return categoriesData
    }
)

const dataCartShare = cartShareResponse.value

const totalItemsCounts = (data) => {
    let totalCount = 0
    for (const group of data) {
        for (const key in group) {
            if (group.hasOwnProperty(key)) {
                const item = group[key]
                totalCount += parseInt(item.count, 10) || 0
            }
        }
    }
    return totalCount
}

const totalItemsPrice = (data) => {
    let totalPrice = 0
    for (const group of data) {
        for (const key in group) {
            if (group.hasOwnProperty(key)) {
                const item = group[key]
                totalPrice += parseFloat(item.price) * parseInt(item.count, 10) || 0
            }
        }
    }
    return totalPrice
}

const totalItemsWeight = (data) => {
    let totalWeight = 0
    for (const group of data) {
        for (const key in group) {
            if (group.hasOwnProperty(key)) {
                const item = group[key]
                totalWeight += parseFloat(item.weight) * parseInt(item.count, 10) || 0
            }
        }
    }
    return totalWeight.toFixed(1)
}
</script>

<template>
    <section class="back-button__wrap mb-16 mob-mb-12 mob-pl-24 mob-pr-24">
        <div class="container">
            <uiBackButton link="/catalog/">В каталог</uiBackButton>
        </div>
    </section>
    <cartPageTitleShare>С вами поделились списком товаров ({{ totalItemsCounts(dataCartShare) }})</cartPageTitleShare>
    <section class="cart-wrap on-print-layout mt-40 mob-mt-28">
        <div class="container">
            <span class="text-m mob-text-s d-flex color-gray700 w-100 mob-pl-24 mob-pr-24">Вы можете добавить этот список в свою корзину или распечатать его</span>
            <div class="cart d-flex j-sb a-start gap-60 tabL-gap-20 mt-24">
                <div class="cart-list print-style">
                    <div class="cart-list__items d-flex f-column gap-8">

                        <template v-for="(item, index) in dataCartShare" :key="index">

                            <div  
                                v-for="cartItem in item" :key="cartItem.id"
                                class="cart-item d-flex j-start a-center gap-16 p-16 bg-color-gray200 border-radius-16"
                            >
                                <div class="cart-item__image w-72px mw-72px h-72px">
                                    <NuxtLink 
                                        :to="`/product/${cartItem.url}/`" 
                                        class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden"
                                    >
                                        <picture class="d-block h-100 w-100">
                                            <NuxtImg  
                                                v-if="cartItem.image && cartItem.image.url" 
                                                :src="cartItem.image.url" 
                                                :alt="cartItem.image.alt ? cartItem.image.alt : (cartItem.card_title ? cartItem.card_title.split(',').join(', ') : cartItem.menu_title.split(',').join(', '))" 
                                                :title="cartItem.image.title ? cartItem.image.title : (cartItem.card_title ? cartItem.card_title.split(',').join(', ') : cartItem.menu_title.split(',').join(', '))" 
                                                :height="72" 
                                                :width="72" 
				                                :placeholder="`/tmlt-plug.png`"
                                                :modifiers="{ enlarge: true }"
                                                fit="inside"
                                                format="webp" 
                                                class="w-100"
                                            />
                                            <NuxtImg
                                                v-else
                                                src="tmlt-plug.png"
                                                :alt="cartItem.card_title ? cartItem.card_title.split(',').join(', ') : cartItem.menu_title.split(',').join(', ')"
                                                :title="cartItem.card_title ? cartItem.card_title.split(',').join(', ') : cartItem.menu_title.split(',').join(', ')"
                                                :modifiers="{ enlarge: true }"
                                                :height="72"
                                                :width="72"
                                                fit="inside"
                                                loading="lazy"
                                            />
                                        </picture>
                                    </NuxtLink>
                                </div>
                                <div class="cart-item__content d-flex f-column flex-1 gap-8">
                                    <span class="cart-item__content_sku print-article text-s mob-text-xs color-gray700"><span class="">Артикул — </span>{{ cartItem.article }}</span>
                                    <NuxtLink 
                                        :to="`/product/${cartItem.url}/`"
                                        class="cart-item__content_title text-m mob-text-s color-black color-hover-primary anim-fast"
                                        :title="cartItem.card_title ? cartItem.card_title.split(',').join(', ') : cartItem.menu_title.split(',').join(', ')"
                                    >
                                        {{ cartItem.seo_title ? cartItem.seo_title.split(',').join(', ') : cartItem.menu_title.split(',').join(', ') }}
                                    </NuxtLink>
                                    <div class="cart-item__management_mob">
                                        <span class="cart-item__price title-h5 mob-text-m--bold">от&nbsp;<span>{{ priceFormat(cartItem.price) }}</span>&nbsp;₽</span>
                                        <div class="counter custom-counter hide-on-print bg-color-gray400 mob-mxw-90px">
                                            <input class="w-64px mob-w-46px" type="number" min="0" max="10000" :placeholder="count" readonly :value="cartItem.count">
                                        </div>
                                    </div>
                                </div>
                                <div class="cart-item__management d-flex f-column a-end gap-12">
                                    <span class="cart-item__price title-h5">от&nbsp;<span>{{ priceFormat(cartItem.price) }}</span>&nbsp;₽</span>
                                    <div class="counter custom-counter hide-on-print bg-color-gray400">
                                        <input class="w-64px" type="number" min="0" max="10000" :placeholder="count" readonly :value="cartItem.count">
                                    </div>
                                    <span class="print-qty d-none">{{ cartItem.count }} шт</span>
                                </div>
                            </div>

                        </template>

                    </div>
                </div>
                <div class="cart-totals">
                    <div class="cart-totals__price title-h3 d-flex tabS-d-none j-sb a-center mb-12">
                        <span class="fw-500">Итого</span>
                        <span class="fw-600">{{ priceFormat(totalItemsPrice(dataCartShare)) }} ₽</span>
                    </div>
                    <div class="cart-totals__total d-flex tabS-d-none j-sb a-center mb-20 text-s color-gray700">
                        <span>
                            Товары:&nbsp;<span>{{ totalItemsCounts(dataCartShare) }}</span>
                            &nbsp;•&nbsp;<span>{{ totalItemsWeight(dataCartShare) }}</span>&nbsp;кг
                        </span>
                        <span class="hide-on-print">{{ priceFormat(totalItemsPrice(dataCartShare)) }} ₽</span>
                    </div>
                    <div class="cart-totals__mobile">
                        <span class="cart-totals__mobile_counts text-s color-gray700">
                            Товары:&nbsp;<span>{{ totalItemsCounts(dataCartShare) }}</span>
                            &nbsp;•&nbsp;<span>{{ totalItemsWeight(dataCartShare) }}</span>&nbsp;кг
                        </span>
                        <span class="cart-totals__mobile_price title-h5">{{ priceFormat(totalItemsPrice(dataCartShare)) }} ₽</span>
                    </div>
                    
                    <button
                        @click="cartStore.itemAddCartShare(dataCartShare)"
                        class="hide-on-print button-m d-flex tabS-d-none bg-color-hover-primary-secondary color-hover-primary w-100 p-16 mt-20"
                    >
                        Добавить в свою корзину
                    </button>

                    <button 
                        class="cart-totals__mobile_button hide-on-print button-s bg-color-hover-primary-secondary color-hover-primary"
                    >
                        Себе в корзину
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
[data-cart-page] .container {
    width: min(100%, 1248px);
    @media screen and (max-width: $mobile) {
        padding: 0;
    }
}
[data-cart-page] .fixed-minicart__wrap {
    display: none;
}
[data-cart-page] .footer-lite {
    padding-bottom: 74px;
}
</style>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
@media print {
    .print-style {
    }
    .hide-on-print,
    .header-contacts button,
    footer,
    .back-button__wrap,
    .pagetitle-wrap,
    .fixed-minicart__wrap {
        display: none !important;
    }
    .header {
        &-logo {
            p {
                color: $gray800;
                font-size: 11px;
                font-weight: 500;
                line-height: 120%;
            }
        }
        &-contacts {
            flex-direction: column;
            align-items: flex-end;
            gap: 0;
            &__email,
            &__phone {
                height: auto;
                padding: 0;
                border: none;
                display: flex;
                color: $primary;
                text-align: right;
                font-size: 12px;
                font-weight: 500;
                line-height: 120%; 
                svg {
                    display: none;
                }
            }
        }
    }
    .on-print-layout {
        .container {
            width: 100%;
            max-width: 100%;
            padding: 0;
        }
        .cart {
            display: flex;
            flex-direction: column;
            &-item {
                justify-content: space-between;
                align-items: center;
                padding: 7px !important;
                gap: 12px !important;
                &:nth-child(2n) {
                    background: $gray400 !important;
                    border-radius: 4px;
                }
                &__image {
                    width: 48px;
                    height: 48px;
                }
                &__content {
                    flex: 1;
                    &_sku {
                        color: $gray800;
                        font-size: 10px;
                        font-weight: 400;
                        line-height: 14px;
                    }
                    &_title {
                        color: $gray900;
                        font-size: 12px;
                        font-weight: 600;
                        line-height: 14px;
                    }
                }
                &__management {
                    gap: 0;
                }
                &__price {
                    text-align: right;
                    color: $gray800;
                    font-size: 12px;
                    font-weight: 500;
                    line-height: 14px;
                }
            }
            &-totals {
                width: 100%;
                max-width: 100%;
                padding: 12px;
                border-radius: 4px;
                border: 1px solid #E5F0FD;
                &_total {
                    margin-bottom: 0 !important;
                }
                &__mobile {
                    &_button {
                        display: none;
                    }
                }
            }
        }
        .print {
            &-article {
                display: flex;
                flex-direction: row;
                align-items: center;
                gap: 5px;
                span {
                    display: block !important;
                }
            }
            &-qty {
                display: block !important;
                text-align: right;
                color: $gray800;
                font-size: 12px;
                font-weight: 500;
                line-height: 14px;
            }
        }
    }
}
</style>