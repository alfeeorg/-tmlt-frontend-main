<template>
    <section class="products-recommend__wrap bg-color-gray200 mob-border-radius-24 pt-40 pb-40 mob-pt-24 mob-pr-0 mob-pb-24 mob-pl-0 mob-mt-12">
        <button class="products-recommend__prev button-s border-radius-50 icon-24 bg-color-gray200 color-gray900 pt-8 pb-8 pl-8 pr-8">
            <svg>
                <use xlink:href="/sprite.svg#sprite--arrow2-left"></use>
            </svg>
        </button>
        <div class="container">
            <span class="products-recommend__title title-h3 mob-title-h4 mob-pl-24 mob-pr-24">Рекомендуемые товары</span>
            <Swiper
                :class="'products-recommend mt-24'"
                :loop="false"
                :slides-per-view="2"
                :space-between="16"
                :navigation="{
                    nextEl: '.products-recommend__next',
                    prevEl: '.products-recommend__prev',
                    clickable: true
                }"
                :pagination="false"
                :breakpoints="{
                    '768': {
                        slidesPerView: 3,
                        spaceBetween: 0
                    },
                    '991': {
                        slidesPerView: 4,
                        spaceBetween: 0
                    },
                    '1280': {
                        slidesPerView: 5,
                        spaceBetween: 0
                    },
                    '1440': {
                        slidesPerView: 6,
                        spaceBetween: 0
                    },
                }"
                :modules="[SwiperNavigation]"
            >
                <SwiperSlide
                    v-for="item in productsRecommend"
                    :key="item.id"
                >
                    <div class="products-recommend__item">
                        <div class="products-recommend__image pt-10 mob-pt-0 pl-24 mob-pl-0 pr-24 mob-pr-0">
                            <NuxtLink
                                :to="`/product/${item.url}/`"
                                class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden"
                            >
                                <picture class="d-flex a-center j-center w-100 h-100">
                                    <NuxtImg
                                        v-if="item.main_image && item.main_image.url"
                                        :src="item.main_image.url"
                                        :alt="item.main_image.alt ? item.main_image.alt : (item.card_title ? item.card_title : item.menu_title)"
                                        :title="item.main_image.title ? item.main_image.title : (item.card_title ? item.card_title : item.menu_title)"
                                        :height="180"
                                        :width="180"
				                        :placeholder="`/tmlt-plug.png`"
                                        :modifiers="{ enlarge: true }"
                                        fit="inside"
                                        format="webp"
                                        loading="lazy"
                                        class="w-100"
                                    />
                                    <NuxtImg
                                        v-else-if="item.image && item.image.url"
                                        :src="item.image.url"
                                        :alt="item.image.alt ? item.image.alt : (item.card_title ? item.card_title : item.menu_title)"
                                        :title="item.image.title ? item.image.title : (item.card_title ? item.card_title : item.menu_title)"
                                        :height="180"
                                        :width="180"
				                        :placeholder="`/tmlt-plug.png`"
                                        :modifiers="{ enlarge: true }"
                                        fit="inside"
                                        format="webp"
                                        loading="lazy"
                                        class="w-100"
                                    />
                                    <NuxtImg
                                        v-else
                                        src="tmlt-plug.png"
                                        :alt="item.card_title ? item.card_title : item.menu_title"
                                        :title="item.card_title ? item.card_title : item.menu_title"
                                        :height="180"
                                        :width="180"
                                        :modifiers="{ enlarge: true }"
                                        fit="inside"
                                        loading="lazy"
                                        class="w-100 h-50 p-10"
                                    />
                                </picture>
                            </NuxtLink>
                        </div>
                        <div class="products-recommend__content d-flex f-column gap-8 mob-gap-4 pl-24 mob-pl-0 pr-24 mob-pr-0 mt-10">

                            <template v-if="item.count === 0 || !item.count || priceFormat(item.price) === '0' || !item.price">
                                <span class="products-recommend__price title-h4 mob-title-h5">По запросу</span>
                            </template>
                            <template v-else>
                                <span class="products-recommend__price title-h4 mob-title-h5">от&nbsp;<span>{{ priceFormat(item.price) }}</span>&nbsp;₽&nbsp;<sup>{{ item.unit ? '/' + item.unit : '' }}</sup></span>
                            </template>
                            <NuxtLink
                                :to="`/product/${item.url}`"
                                class="products-recommend__title text-m mob-text-s color-hover-primary"
                                :title="item.card_title ? item.card_title.split(',').join(', ') : item.menu_title.split(',').join(', ')"
                            >
                                {{ item.seo_title ? item.seo_title.split(',').join(', ') : item.menu_title.split(',').join(', ') }}
                            </NuxtLink>
                        </div>
                        <div class="products-recommend__addtocart pl-10 mob-pl-0 pr-10 mob-pr-0">

                            <template v-if="item.count === 0 || !item.count || priceFormat(item.price) === '0' || !item.price">

                                <PopupCallback
                                    :buttonText="'Заказать с завода'"
                                    :popupTitle='`Заказать "${ item.seo_title ? item.seo_title.toLowerCase().split(",").join(", ") : item.menu_title.toLowerCase().split(",").join(", ") }" с завода`'
                                    :popupType="`Заказать с завода: ${item.seo_title ? item.seo_title.split(',').join(', ') : item.menu_title.split(',').join(', ')}`"
                                    :buttonClass="'button-s bg-color-gray400 bg-color-hover-primary-secondary color-gray900 w-100 mt-20 pre'"
                                />

                            </template>
                            <template v-else>

                                <template v-if="!isItemAdded(item.id)">
                                    <button
                                        @click="cartStore.itemAddCartCategory(item)"
                                        class="button-s bg-color-gray400 bg-color-hover-primary-secondary color-gray900 w-100 mt-20 pre"
                                    >
                                        <template v-if="item.min_count > 1">В корзину от {{ item.min_count }}&nbsp;{{ item.unit || 'шт' }}</template>
                                        <template v-else>В корзину</template>
                                    </button>
                                </template>

                                <template v-else>
                                    <div class="products-item__addcart_wrap_added d-flex f-row gap-10 mt-20">
                                        <template
                                            v-for="cartItem in cartStore.productsCart"
                                            :key="cartItem.id"
                                        >
                                            <div
                                                class="counter custom-counter bg-color-gray500 h-40px w-100"
                                                v-if="cartItem.id === item.id"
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
                                        <NuxtLink
                                            to="/cart/"
                                            class="button-s icon-32 mw-40px w-40px h-40px p-0 bg-color-green bg-color-hover-green color-hover-gray200"
                                        >
                                            <svg>
                                                <use xlink:href="/sprite.svg#sprite--arrow2-right"></use>
                                            </svg>
                                        </NuxtLink>
                                    </div>
                                </template>

                            </template>

                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
        <button class="products-recommend__next button-s border-radius-50 icon-24 bg-color-gray200 color-gray900 pt-8 pb-8 pl-8 pr-8">
            <svg>
                <use xlink:href="/sprite.svg#sprite--arrow2-right"></use>
            </svg>
        </button>
    </section>
</template>

<script setup>
const config = useRuntimeConfig()
import { useCartStore } from '/stores/cart'
const cartStore = useCartStore()
const img = useImage()

const props = defineProps({
    productsRecommend: {
        type: Object,
        require: true,
        default: () => { }
    }
})

const isItemAdded = (itemId) => {
    const item = cartStore.productsCart.find((item) => item.id === itemId)
    return item && item.isAdded
}
</script>

<style lang="scss" scoped>
.products {
    &-recommend {
        &__item {
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        &__content {
            flex: 1;
        }

        .swiper-wrapper {
            align-items: stretch;
        }

        .swiper-slide {
            height: auto;
        }
    }
}
</style>