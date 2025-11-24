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

const { filteredAttributes } = useFilteredAttributes(props.product.options, 6, 50, 50, ['Ссылка на инструкцию', 'Ссылка на сертификат', 'Адрес видео на YouTube или Vimeo', 'Предметные', 'Лайфстайл', 'Ссылки YouTube видео ОМК', 'Сертификаты', 'Мануалы', 'Листовки'])
const attributesLength = filteredAttributes.value.length
</script>

<template>
    <div class="products-item__wrap bg-color-gray200">

        <NuxtLink
            :to="`/product/${product.url}/`"
            :title="product.card_title ? product.card_title : product.menu_title"
            class="products-item"
        >
            <div class="products-item__image">
                <div class="d-block h-100 bg-color-gray400 border-radius-6 overflow-hidden">
                    <picture class="d-block w-100 h-100">
                        <NuxtImg
                            v-if="product.main_image && product.main_image.url"
                            :src="product.main_image.url"
                            :alt="product.main_image.alt ? product.main_image.alt : (product.card_title ? product.card_title : product.menu_title)"
                            :title="product.main_image.title ? product.main_image.title : (product.card_title ? product.card_title : product.menu_title)"
                            :height="140"
                            :width="140"
				            :placeholder="`/tmlt-plug.png`"
                            :modifiers="{ enlarge: true }"
                            fit="inside"
                            loading="lazy"
                            format="webp"
                            class="w-100 h-100 p-10"
                        />
                        <NuxtImg
                            v-else-if="product.image && product.image.url"
                            :src="product.image.url"
                            :alt="product.image.alt ? product.image.alt : (product.card_title ? product.card_title : product.menu_title)"
                            :title="product.image.title ? product.image.title : (product.card_title ? product.card_title : product.menu_title)"
                            :height="140"
                            :width="140"
				            :placeholder="`/tmlt-plug.png`"
                            :modifiers="{ enlarge: true }"
                            fit="inside"
                            loading="lazy"
                            format="webp"
                            class="w-100 h-100 p-10"
                        />
                        <NuxtImg
                            v-else
                            src="tmlt-plug.png"
                            :alt="product.card_title ? product.card_title : product.menu_title"
                            :title="product.card_title ? product.card_title : product.menu_title"
                            :height="140"
                            :width="140"
                            :modifiers="{ enlarge: true }"
                            fit="inside"
                            loading="lazy"
                            class="w-100 h-100 p-10"
                        />
                    </picture>
                </div>
            </div>

            <div class="products-item__content">

                <template v-if="product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price">
                    <span class="products-item__price title-h5">По запросу</span>
                </template>
                <template v-else>
                    <span class="products-item__price title-h5">от&nbsp;{{ priceFormat(product.price) }}&nbsp;₽&nbsp;<sup>{{ product.unit ? '/' + product.unit : '' }}</sup></span>
                </template>

                <span class="products-item__sku text-s color-gray700">Артикул — {{ product.article }}</span>

                <span class="products-item__title text-m anim-fast">
                    {{ product.seo_title ? product.seo_title.split(',').join(', ') : product.menu_title.split(',').join(', ') }}
                </span>
                <ul class="products-item__attributes p-0 lstn text-s color-gray700">
                    <li
                        v-for="attribute in filteredAttributes"
                        :key="attribute.id"
                        :class="['products-item__attributes_item d-flex f-row a-start j-sb', { 'one-column': attributesLength <= 3 }]"
                    >
                        <span class="products-item__attributes_key text-left">{{ attribute.key }}:</span>
                        <span class="products-item__attributes_value color-gray900 bg-color-gray200 text-right" v-html="attribute.value"></span>
                    </li>
                </ul>
            </div>
        </NuxtLink>

        <div class="products-item__interactive d-flex f-column j-center">

            <template v-if="product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price">
                <span class="products-item__price title-h5">По запросу</span>
            </template>
            <template v-else>
                <span class="products-item__price title-h5">от&nbsp;{{ priceFormat(product.price) }}&nbsp;₽&nbsp;<sup>{{ product.unit ? '/' + product.unit : '' }}</sup></span>
            </template>

            <div class="products-item__addcart_wrap d-flex f-column a-center gap-8">


                <template v-if="product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price">

                    <PopupCallback
                        :buttonText="'Заказать с завода'"
                        :popupTitle='`Заказать ${product.menu_title.toLowerCase()} с завода`'
                        :popupType="'from-factory'"
                        :popupInfo="`Заказать с завода: ${product.menu_title}`"
                        :buttonClass="'products-item__addtocart button-s pre w-100'"
                    />

                </template>
                <template v-else>

                    <template v-if="!isItemAdded(product.id)">
                        <button
                            @click="cartStore.itemAddCartCategory(product)"
                            class="products-item__addtocart button-s pre w-100"
                        >
                            <template v-if="product.min_count > 1">В корзину от {{ product.min_count }}&nbsp;{{ product.unit || 'шт' }}</template>
                            <template v-else>В корзину</template>
                        </button>
                    </template>

                    <template v-else>
                        <div class="products-item__addcart_wrap_added d-flex f-row gap-10">
                            <template
                                v-for="cartItem in cartStore.productsCart"
                                :key="cartItem.id"
                            >
                                <div
                                    class="counter custom-counter bg-color-gray500 h-40px w-100"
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

        <div class="products-item__interactive__mob">

            <template v-if="product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price">

                <PopupCallback
                    :buttonText="'Заказать с завода'"
                    :popupTitle='`Заказать "${product.menu_title.toLowerCase()}" с завода`'
                    :popupType="'from-factory'"
                    :popupInfo="`Заказать с завода: ${product.menu_title}`"
                    :buttonClass="'products-item__addtocart button-s pre w-100 mxw-70 mt-16'"
                />

            </template>
            <template v-else>

                <template v-if="!isItemAdded(product.id)">
                    <button
                        @click="cartStore.itemAddCartCategory(product)"
                        class="products-item__addtocart button-s pre w-100 mxw-70 mt-16"
                    >
                        <template v-if="product.min_count > 1">В корзину от {{ product.min_count }}&nbsp;{{ product.unit || 'шт' }}</template>
                        <template v-else>В корзину</template>
                    </button>
                </template>

                <template v-else>
                    <div class="products-item__addcart_wrap_added d-flex f-row mxw-70 gap-10 mt-16">
                        <template
                            v-for="cartItem in cartStore.productsCart"
                            :key="cartItem.id"
                        >
                            <div
                                class="counter custom-counter bg-color-gray500 h-40px w-100"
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
                                    max="100000"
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
</template>


<style></style>