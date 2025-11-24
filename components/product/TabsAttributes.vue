<template>
    <div class="product-tabs__content_item product-tabs__content_attributes">
        <h3 class="title-h4 d-none mob-d-block">Характеристики</h3>
        <div class="product-tabs__attributes">
            <ul class="d-flex f-column lstn text-m color-gray700 gap-8 p-0">
                <li 
                    v-if="brand && brand.url"
                    class="d-flex f-row a-start j-sb"
                >
                    <span class="w-50">Бренд</span>
                    <span class="color-gray900 w-50">
                        <NuxtLink :to="'/brand/' + brand.url + '/'">{{ brand.name }}</NuxtLink>
                    </span>
                </li>
                <li 
                    v-for="attribute in filteredAttributes"
                    :key="attribute"
                    class="d-flex f-row a-start j-sb"
                >
                    <span class="w-50">{{ attribute.key }}</span>
                    <span class="color-gray900 w-50" v-html="attribute.value"></span>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    brand: {
        type: Object,
        require: true,
        default: () => {}
    },
    attributes: {
        type: Array,
        required: true
    }
})

const { filteredAttributes } = useFilteredAttributes(props.attributes, null, null, null)
</script>

<style>

</style>