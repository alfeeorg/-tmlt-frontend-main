<template>
    <section class="common-description__wrap" v-if="!contentEmpty && productsLength !== 0">
        <div class="container">
            <div class="common-description" v-html="cleanedContent"></div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    content: {
        type: String,
        require: true,
        default: () => {}
    },
    category: {
        type: Object,
        require: true,
        default: () => {}
    }
})

const {
    totalItems
} = useProducts(props)
const productsLength = totalItems.length

// Контент страницы
const contentEmpty = ref(false)
const cleanedContent = cleanContent(props.content)

onMounted(() => {
    if (props.content === null || cleanedContent.trim() === '') {
        contentEmpty.value = true
    }
})
</script>