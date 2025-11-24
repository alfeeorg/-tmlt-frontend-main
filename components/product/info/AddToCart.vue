<script setup>
import { useCartStore } from '/stores/cart'
const cartStore = useCartStore()

const props = defineProps({
    product: {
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

<template>
    <div class="product-info__addcart_wrap d-flex f-row a-center gap-16 mt-24 mob-mt-12">

        <template v-if="product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price">
            <PopupCallback
                :buttonText="'Заказать с завода'"
                :popupTitle='`Заказать ${product.menu_title.toLowerCase()} с завода`'
                :popupType="'from-factory'"
                :popupInfo="`Заказать с завода: ${product.menu_title}`"
                :buttonClass="'button-m bg-color-hover-gray500 color-hover-gray900 w-100'"
            />
        </template>

        <template v-else>
            <template v-if="!isItemAdded(product.id)">
                <button
                    @click="cartStore.itemAddCartProduct(product)"
                    class="product-info__button_addtocart button-m bg-color-hover-gray500 color-hover-gray900 w-100"
                >
                    <template v-if="product.min_count > 1">
                        В корзину от {{ product.min_count }}&nbsp;{{ product.unit || 'шт' }}
                    </template>
                    <template v-else>
                        В корзину
                    </template>
                </button>
            </template>
            <template v-else>
                <NuxtLink
                    to="/cart/"
                    class="product-info__button_addtocart button-m mob-text-m pre bg-color-green bg-color-hover-green color-hover-gray200 w-100 lapS-text-center mob-pl-12 mob-pr-12"
                >
                    Перейти в корзину
                </NuxtLink>
                <template
                    v-for="cartItem in cartStore.productsCart"
                    :key="cartItem.id"
                >
                    <div
                        class="counter custom-counter h-48px bg-color-gray200"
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
            </template>
        </template>
    </div>
</template>