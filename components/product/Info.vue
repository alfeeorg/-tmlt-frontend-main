<script setup>
const props = defineProps({
    product: {
        type: Object,
        require: true,
        default: () => { }
    }
})

const emit = defineEmits(['changeTab'])
const changeTab = (tabId) => {
    emit('changeTab', tabId)
}
</script>

<template>
    <section class="product-info__wrap">
        <div class="container">
            <div class="product-info d-flex a-start f-wrap gap-20 lapS-gap-20 mob-gap-0 pt-40 mob-pt-0 pb-100 mob-pb-0">
                <ProductGallerySlider :product="product" />
                <div class="product-info__content">
                    <productInfoDescription 
                        :product="product" 
                        @changeTab="changeTab" 
                    />
                    <productInfoAttributes 
                        :product="product" 
                        @changeTab="changeTab" 
                    />
                </div>
                <div class="product-info__sidebar_wrap mob-p-24">
                    <div class="product-info__sidebar bg-color-gray400 border-radius-20 pt-24 pb-16 pl-24 pr-24 lapS-p-16">
                        <productInfoPrice :product="product" />
                        <!-- <productInfoDelivery /> -->
                        <ProductInfoAddToCart :product="product" />
                        <PopupCallback
                            :buttonText="'Оптом в 1 клик'"
                            :popupTitle='`Оформить быстрый заказ на ${product.menu_title.toLowerCase()}`'
                            :popupType="'order-one-click'"
                            :popupInfo="`Оптом в 1 клик: ${product.menu_title}`"
                            :buttonClass="'product-info__button_fastbuy button-m bg-color-primary-secondary bg-color-hover-gray500 color-primary color-hover-gray900 w-100 mt-12'"
                        />
                        <!-- <productInfoMinPrice :product="product" /> -->
                    </div>
                    <productInfoRent :product="product" />
                    <productInfoSizes :product="product" />
                </div>
            </div>
        </div>
    </section>
</template>