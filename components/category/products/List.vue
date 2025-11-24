<script setup>
const props = defineProps({
    totalItems: {
        type: Number,
        require: true,
        default: () => {}
    },
    products: {
        type: Array,
        require: true,
        default: () => {}
    },
    content: {
        type: String,
        require: true,
        default: () => {}
    },
    activeView: {
        type: String,
        require: true
    },
    isLoading: {
        type: Boolean,
        require: true,
        default: () => {}
    },
    skeletonItems: {
        type: Number,
        require: true,
        default: () => {}
    }
})

// Контент страницы
const contentEmpty = ref(false)
const cleanedContent = cleanContent(props.content)

onMounted(() => {
    if (props.content === null || cleanedContent.trim() === '') {
        contentEmpty.value = true
    }
})
</script>

<template>
    <div class="products-list">
        <div 
            v-if="products.length !== 0 || totalItems !== 0"
            :class="['products-list__item overflow-hidden mt-12', activeView]"
        >
            <template 
                v-for="(product, index) in products" 
                :key="product.id"
            >
                <categoryProductsListItem :product="product"/>
                <template v-if="products.length >= 5 && index === 1">
                    <categoryProductsForm />
                </template>
            </template>
            <template v-if="isLoading">
                <CategoryProductsSkeletonItem 
                    v-for="index in skeletonItems" 
                    :key="'skeleton-' + index"
                />
            </template>
        </div>
        <div 
            v-else
            class="products-empty d-block mob-pl-24 mob-pr-24"
        >
            <div class="common-description__wrap" v-if="!contentEmpty">
                <div class="common-description" v-html="cleanedContent"></div>
            </div>
            <span 
                v-else
                class="text-m"
            >
                В данной категории нет товаров
            </span>
        </div>
    </div>
</template>