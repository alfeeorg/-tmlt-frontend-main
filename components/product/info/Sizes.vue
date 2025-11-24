<script setup>
const props = defineProps({
    product: {
        type: Object,
        require: true,
        default: () => { }
    }
})

const { hasPackageSize, processedPackageProperties } = usePackageProperties(props.product)
</script>

<template>
    <div 
        v-if="hasPackageSize"
        class="product-info__sizes border-radius-20 button-border-1 border-color-gray400 p-16 mt-12"
    >
        <span class="title-h5 mb-16">Информация об упаковке</span>
        <ul class="d-flex f-column lstn text-m color-gray700 gap-8 p-0 mt-16">
            <template
                v-for="property in processedPackageProperties" 
                :key="property.value" 
            >
                <li 
                    v-if="property.processedValue"
                    class="d-flex f-row a-start j-sb pos-rel"
                >
                    <span class="product-info__sizes_key d-flex f-row a-start w-60">
                        <span class="bg-color-gray200 pr-8">
                            {{ property.key }}, {{ property.unit ? product.package_size[property.unit] : '' }}
                        </span>
                        <span class="sep flex-1 w-90 pos-abs l-0"></span>
                    </span>
                    <span class="product-info__sizes_value text-right color-gray900 w-auto bg-color-gray200 pl-8">
                        {{ property.processedValue }}
                    </span>
                </li>
            </template>
        </ul>
    </div>
</template>