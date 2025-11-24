<template>
    <div 
        v-if="!contentEmpty"
        class="product-tabs__content_item product-tabs__content_description"
    >
        <h3 class="title-h4 d-none mob-d-block">Описание</h3>
        <div class="product-tabs__description">
            <div class="product-tabs__description_content" v-html="cleanedContent"></div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    content: {
        type: String,
        require: true,
        default: () => {}
    }
})

const contentEmpty = ref(false)
const cleanedContent = cleanContent(props.content)

onMounted(() => {
    if (props.content === null || cleanedContent.trim() === '') {
        contentEmpty.value = true
    }
})
</script>