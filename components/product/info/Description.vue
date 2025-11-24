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

const contentEmpty = ref(false)
const cleanedContent = cleanContent(props.product.seo_description)
if (props.product.seo_description === null) {
    contentEmpty.value = true
}
</script>

<template>           
    <div 
        v-if="!contentEmpty"
        class="product-info__description mb-40"
    >
        <span class="title-h5">Описание</span>
        <div 
            class="product-info__description_content d-flex f-column text-m color-gray800 gap-8 mt-12 pr-20 lapS-pr-0" 
            v-html="cleanedContent"
        >
        </div>
        <button
            v-if="product.content"
            @click="scrollToElement('tabs'), changeTab('description')"
            class="description-more color-primary color-hover-gray900 cup mt-16 p-0 button-border-none bg-color-none"
        >
            Подробнее
        </button>
    </div>
</template>