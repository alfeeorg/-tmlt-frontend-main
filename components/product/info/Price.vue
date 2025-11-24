<script setup>
const props = defineProps({
    product: {
        type: Object,
        require: true,
        default: () => { }
    }
})
</script>

<template>
    <template v-if="product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price">
        <span class="product-info__price title-h3 mob-title-h4">По запросу</span>
    </template>
    <template v-else>
        <span class="product-info__price title-h3 mob-title-h4">от&nbsp;{{ priceFormat(product.price)
        }}&nbsp;₽&nbsp;<sup>{{ product.unit ? '/' + product.unit : '' }}</sup></span>
    </template>
</template>