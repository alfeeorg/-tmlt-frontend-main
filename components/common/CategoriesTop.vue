<script setup>
const props = defineProps({
    popularCategories: {
        type: Object,
        require: true,
        default: () => {}
    }
})

const filteredLimitedCategories = computed(() => {
    // Ограничить вывод в 5 элементов с помощью метода slice
    return props.popularCategories.slice(0, 5)
})
</script>

<template>
    <section class="catalog-top__wrap mob-bg-color-gray200 mob-border-radius-16 pt-40 pb-40 mob-p-24 mob-mt-12">
        <div class="container">
            <span class="catalog-top__title title-h3">Топ категорий</span>
            <div class="catalog-top mt-24">
                <commonCategoriesTopItem v-for="category in filteredLimitedCategories" :key="category.id" :category="category" />
            </div>
        </div>
    </section>
</template>