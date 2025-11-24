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
    <div
        v-if="product.in_rent"
        class="product-info__rent mt-16 pl-24 pr-24 mob-p-0"
    >
        <a
            :href="`${product.rent_link}`"
            class="button-m bg-color-yellow color-gray900 w-100"
            target="_blank"
        >
            Взять в аренду
        </a>
    </div>
</template>