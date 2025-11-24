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

const { filteredAttributes } = useFilteredAttributes(props.product.options, 4)
</script>

<template>
    <div
        v-if="product.options.length > 0"
        class="product-info__attributes"
    >
        <span class="title-h5">Характеристики</span>
        <ul class="d-flex f-column lstn text-m color-gray700 gap-8 p-0 mt-12 max-w-200px">
            <li 
                v-if="product.brand && product.brand?.url"
                class="d-flex f-row a-start j-sb pos-rel"
            >
                <span class="product-info__attributes_key d-flex f-row a-start w-60">
                    <span class="bg-color-gray200 pr-8">Бренд</span>
                    <span class="sep flex-1 w-90 pos-abs l-0"></span>
                </span>
                <span class="product-info__attributes_value color-gray900 w-40 bg-color-gray200 pl-8">
                    <NuxtLink :to="'/brand/' + product.brand.url + '/'">{{ product.brand.name }}</NuxtLink>
                </span>
            </li>
            <li
                v-for="(attribute, index) in filteredAttributes"
                :key="index"
                class="d-flex f-row a-start j-sb pos-rel"
            >
                <span class="product-info__attributes_key d-flex f-row a-start w-60">
                    <span class="bg-color-gray200 pr-8">{{ attribute.key }}</span>
                    <span class="sep flex-1 w-90 pos-abs l-0"></span>
                </span>
                <span class="product-info__attributes_value color-gray900 w-40 bg-color-gray200 pl-8" v-html="attribute.value"></span>
            </li>
        </ul>
        <button
            @click="scrollToElement('tabs'), changeTab('attributes')"
            class="attributes-more color-primary color-hover-gray900 cup mt-16 p-0 button-border-none bg-color-none"
        >
            Все характеристики
        </button>
    </div>
</template>