<script setup>
import { useCartStore } from '/stores/cart'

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

const cartStore = useCartStore()
const img = useImage()
const selectAll = ref(false)
const { notify } = useNotification()

// Уведомление при удалении выбранных товаров
function removeSelectCartNotify() {
    notify({
        type: "warn",
        title: "Выбранные товары удалены из корзины",
    })
}

const toggleCartItemSelection = (cartItem) => {
    cartItem.selected = !cartItem.selected
    updateSelectAll() // вызываем функцию обновления состояния чекбокса "Выбрать все"
}

const toggleSelectAll = () => {
    const newValue = !selectAll.value
    cartStore.productsCart.forEach((cartItem) => {
        cartItem.selected = newValue
    })
    updateSelectAll() // Вызов функции для обновления флажка "Выбрать все"
}

watch(() => cartStore.productsCart.map(cartItem => cartItem.selected), (newValues) => {
    selectAll.value = newValues.every(selected => selected)
})

// Функция для обновления состояния флажка "Выбрать все"
const updateSelectAll = () => {
    selectAll.value = cartStore.productsCart.length > 0 && cartStore.productsCart.every(cartItem => cartItem.selected)
}

// Удаление единичного товара кнопкой "удалить"
function removeProductItem(idx) {
    const id = cartStore.productsCart[idx].id
    cartStore.productsCart.splice(idx, 1)
    cartStore.itemRemoveCart(id)
}

// Удаление выбранных чекбоксами товаров
const deleteSelectedItems = () => {
    cartStore.productsCart = cartStore.productsCart.filter(cartItem => !cartItem.selected)
    removeSelectCartNotify()
}

// Инициализация состояния флажка "Выбрать все" из локального хранилища при монтировании компонента
onMounted(() => {
    const savedSelectAll = localStorage.getItem('selectAll')
    if (savedSelectAll) {
        selectAll.value = savedSelectAll === 'true'
    }

    updateSelectAll()
})

// const { $minPriceData } = useNuxtApp()
// const getMinPriceForCategory = () => {
//     // Проверяем наличие товаров определенных категорий в корзине
//     const hasSpecialCategory = cartStore.productsCart.some(product => $minPriceData.specialCategoryArray.value.includes(product.parent_id))

//     // Если есть товары с категориями specialCategoryArray, возвращаем specialMinPrice, иначе defaultMinPrice
//     return hasSpecialCategory ? $minPriceData.specialMinPrice.value : $minPriceData.defaultMinPrice.value
// }
</script>

<template>
    <section class="back-button__wrap mb-16 mob-mb-12 mob-pl-24 mob-pr-24">
        <div class="container">
            <uiBackButton link="/catalog/">Вернуться в каталог</uiBackButton>
        </div>
    </section>
    <cartPageTitle :products="cartStore.productsCart">Корзина ({{ cartStore.totalItemsCounts() }})</cartPageTitle>
    <section class="cart-wrap on-print-layout mt-40 mob-mt-28">
        <div class="container">
            <div class="cart d-flex j-sb a-start gap-60 tabL-gap-20">
                <div class="cart-list print-style">
                    <div  
                        v-if="cartStore.totalItemsCounts()"
                        class="cart-list__management hide-on-print d-flex a-center j-sb pt-16 pb-16 pl-16 pr-24 mob-p-16 bg-color-gray200 border-radius-12"
                    >
                        <div class="cart-list__management_select d-flex a-center gap-8">
                            <div class="custom-checkbox__wrap">
                                <input type="checkbox" id="select-all" class="custom-checkbox" :checked="selectAll" @change="toggleSelectAll" />
                                <label for="select-all"><span class="text-m ml-8">Выбрать все</span></label>
                            </div>
                        </div>
                        <div class="cart-list__management_delete">
                            <button 
                                @click="deleteSelectedItems"
                                class="button-s p-0 h-auto bg-color-none color-primary bg-color-hover-none" 
                            >
                                Удалить выбранные
                            </button>
                        </div>
                    </div>
                    <span v-if="!cartStore.totalItemsCounts()" class="cart-empty text-m mob-pl-24 mob-pr-24">Ваша корзина пуста</span>
                    <div class="cart-list__items d-flex f-column gap-8 mt-24 mob-mt-12">

                        <div 
                            v-for="(cartItem, index) in cartStore.productsCart" :key="cartItem.id"
                            class="cart-item d-flex j-start a-center gap-16 p-16 bg-color-gray200 border-radius-16"
                        >
                            
                            <div class="cart-item__choose hide-on-print">
                                <div class="custom-checkbox__wrap">
                                    <input
                                        type="checkbox"
                                        :id="`prod-${cartItem.id}`"
                                        class="custom-checkbox"
                                        :checked="cartItem.selected"
                                        @change="toggleCartItemSelection(cartItem)"
                                    >
                                    <label :for="`prod-${cartItem.id}`"></label>
                                </div>
                            </div>
                            <div class="cart-item__image w-72px mw-72px h-72px">
                                <NuxtLink 
                                    :to="`/product/${cartItem.url}/`" 
                                    class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden"
                                >
                                    <picture class="d-block h-100 w-100">
                                        <NuxtImg  
                                            v-if="cartItem.image && cartItem.image.url" 
                                            :src="cartItem.image.url" 
                                            :alt="cartItem.image.alt ? cartItem.image.alt : cartItem.card_title" 
                                            :title="cartItem.image.title ? cartItem.image.title : cartItem.card_title" 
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
                                            :height="72"
                                            :width="72"
                                            :modifiers="{ enlarge: true }"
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
                                        <button 
                                            @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity - (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                            class="custom-counter__minus"
                                        >
                                            <svg>
                                                <use xlink:href="/sprite.svg#sprite--minus"></use>
                                            </svg>
                                        </button>
                                        <input class="w-64px mob-w-46px" type="number" min="0" max="1000000" placeholder="1" readonly :value="cartItem.quantity" @input="cartStore.itemQtyChange(cartItem.id, $event.target.value)">
                                        <button 
                                            @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity + (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                            class="custom-counter__plus"
                                        >
                                            <svg>
                                                <use xlink:href="/sprite.svg#sprite--plus"></use>
                                            </svg>
                                        </button>
                                    </div>
                                    <span class="print-qty d-none">{{ cartItem.quantity }} шт</span>
                                </div>
                                <button 
                                    @click="removeProductItem(index)"
                                    class="hide-on-print button-s p-0 h-auto bg-color-none bg-color-hover-none text-s color-gray700 anim-fast"
                                >
                                    Удалить
                                </button>
                            </div>
                            <div class="cart-item__management d-flex f-column gap-12">
                                <span class="cart-item__price title-h5">от&nbsp;<span>{{ priceFormat(cartItem.price) }}</span>&nbsp;₽</span>
                                <div class="counter custom-counter hide-on-print bg-color-gray400">
                                    <button 
                                        @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity - (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                        class="custom-counter__minus"
                                    >
                                        <svg>
                                            <use xlink:href="/sprite.svg#sprite--minus"></use>
                                        </svg>
                                    </button>
                                    <input class="w-64px" type="number" min="0" max="1000000" placeholder="1" readonly :value="cartItem.quantity" @input="cartStore.itemQtyChange(cartItem.id, $event.target.value)">
                                    <button 
                                        @click="cartStore.itemQtyChange(cartItem.id, cartItem.quantity + (cartItem.MinQtyOrder ? cartItem.MinQtyOrder : 1))"
                                        class="custom-counter__plus"
                                    >
                                        <svg>
                                            <use xlink:href="/sprite.svg#sprite--plus"></use>
                                        </svg>
                                    </button>
                                </div>
                                <span class="print-qty d-none">{{ cartItem.quantity }} шт</span>
                            </div>
                        </div>


                    </div>
                </div>
                <div 
                    v-if="cartStore.totalItemsCounts()" 
                    class="cart-totals"
                >
                    <div class="cart-totals__price title-h3 d-flex tabS-d-none j-sb a-center mb-12">
                        <span class="fw-500">Итого</span>
                        <span class="fw-600">{{ priceFormat(cartStore.totalItemsPrice()) }} ₽</span>
                    </div>
                    <div class="cart-totals__total d-flex tabS-d-none j-sb a-center mb-20 text-s color-gray700">
                        <span>Товары:&nbsp;<span>{{ cartStore.totalItemsCounts() }}</span><template v-if="cartStore.totalItemsWeight() > 0">&nbsp;•&nbsp;<span>{{ cartStore.totalItemsWeight() }}</span>&nbsp;кг</template></span>
                        <span class="hide-on-print">{{ priceFormat(cartStore.totalItemsPrice()) }} ₽</span>
                    </div>
                    <div class="cart-totals__mobile">
                        <span class="cart-totals__mobile_counts text-s color-gray700">Товары:&nbsp;<span>{{ cartStore.totalItemsCounts() }}</span>&nbsp;•&nbsp;<span>{{ cartStore.totalItemsWeight() }}</span>&nbsp;кг</span>
                        <span class="cart-totals__mobile_price title-h5">{{ priceFormat(cartStore.totalItemsPrice()) }} ₽</span>
                    </div>
                    <NuxtLink 
                        to="/cart/checkout/" 
                        class="hide-on-print button-m d-flex tabS-d-none bg-color-hover-primary-secondary color-hover-primary w-100 p-16 mt-20"
                        @click="loadGeo()"
                    >
                        Перейти к оформлению
                    </NuxtLink>
                    <NuxtLink 
                        to="/cart/checkout/" 
                        class="cart-totals__mobile_button hide-on-print button-s bg-color-hover-primary-secondary color-hover-primary"
                        @click="loadGeo()"
                    >
                        Оформить
                    </NuxtLink>
                    <!-- <template v-if="cartStore.totalItemsPrice() >= getMinPriceForCategory()">
                        <NuxtLink 
                            to="/cart/checkout/" 
                            class="hide-on-print button-m d-flex tabS-d-none bg-color-hover-primary-secondary color-hover-primary w-100 p-16 mt-20"
                            @click="loadGeo()"
                        >
                            Перейти к оформлению
                        </NuxtLink>
                        <NuxtLink 
                            to="/cart/checkout/" 
                            class="cart-totals__mobile_button hide-on-print button-s bg-color-hover-primary-secondary color-hover-primary"
                            @click="loadGeo()"
                        >
                            Оформить
                        </NuxtLink>
                    </template>
                    <template v-else>
                        <button class="hide-on-print button-m d-flex tabS-d-none bg-color-hover-primary color-hover-gray200 w-100 p-16 mt-20 cud">
                            <span>Заказ от </span>&nbsp;<span class="color-gray200">{{ priceFormat(getMinPriceForCategory()) }}</span>&nbsp;<span class="color-gray200">₽</span>
                        </button>
                        <button
                            class="cart-totals__mobile_button hide-on-print button-s bg-color-hover-primary color-hover-gray200 cud"
                            @click="loadGeo()"
                        >
                            <span>Заказ от </span>&nbsp;<span class="color-gray200">{{ priceFormat(getMinPriceForCategory()) }}</span>&nbsp;<span class="color-gray200">₽</span>
                        </button>
                    </template>
                    <span class="d-block text-s color-gray900 text-center mt-20">
                        Минимальная сумма заказа —&nbsp;<span class="color-gray700">{{ priceFormat(getMinPriceForCategory()) }}</span>&nbsp;<span class="color-gray700">₽</span>
                    </span> -->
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