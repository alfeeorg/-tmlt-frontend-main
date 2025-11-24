<script setup>
const { $minPriceData } = useNuxtApp()
const props = defineProps({
    product: {
        type: Object,
        require: true,
        default: () => { }
    }
})
</script>

<template>         
    <template v-if="product.count !== 0 && product.count && priceFormat(product.price) !== '0' && product.price">
        <span class="product-info__minorder d-block text-s color-gray900 text-center mt-16" v-if="(product.price < $minPriceData.defaultMinPrice.value && ! $minPriceData.specialCategoryArray.value.includes(product.parent_id)) || ($minPriceData.specialCategoryArray.value.includes(product.parent_id))">
            Минимальная сумма заказа —&nbsp;
            <span class="color-gray700">
                {{ $minPriceData.specialCategoryArray.value.includes(product.parent_id) ? priceFormat($minPriceData.specialMinPrice.value) : priceFormat($minPriceData.defaultMinPrice.value) }}
            </span>&nbsp;
            <span class="color-gray700">₽</span>
        </span>
    </template>
</template>