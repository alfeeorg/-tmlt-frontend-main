<script setup>
const props = defineProps({
    currentPage: {
        type: Number,
        required: true,
    },
    totalPages: {
        type: Number,
        required: true,
    }
})

const visiblePages = computed(() => {
    const currentPage = props.currentPage
    const totalPages = props.totalPages

    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const visiblePages = []

    if (currentPage <= 4) {
        visiblePages.push(...Array.from({ length: 5 }, (_, i) => i + 1))
        visiblePages.push(null)
        visiblePages.push(totalPages - 1, totalPages)
    } else if (currentPage >= totalPages - 3) {
        visiblePages.push(1, 2)
        visiblePages.push(null)
        visiblePages.push(...Array.from({ length: 5 }, (_, i) => totalPages - 4 + i))
    } else {
        visiblePages.push(1, 2)
        visiblePages.push(null)
        visiblePages.push(currentPage - 1, currentPage, currentPage + 1)
        visiblePages.push(null)
        visiblePages.push(totalPages - 1, totalPages)
    }

    return visiblePages
})

const emit = defineEmits(['changePage', 'prevPage', 'nextPage'])

const changePage = (page) => {
    emit('changePage', page)
}
const prevPage = () => {
    emit('prevPage')
}
const nextPage = () => {
    emit('nextPage')
}
</script>

<template>
    <div class="products-pagination bg-color-gray200 border-radius-20 mob-border-radius-24 p-20 mob-pt-12 mob-pb-12 mon-pl-">
        <ul class="d-flex f-row a-center j-center lstn gap-8 p-0">
            <li>
                <button
                    @click="prevPage()" 
                    :disabled="currentPage === 1" 
                    class="products-pagination__next button-s text-s bg-color-primary-secondary color-primary h-32px pt-8 pb-8 pl-12 pr-12"
                >
                    Назад
                </button>
            </li>
            <li v-for="page in visiblePages" :key="page">
                <span v-if="page === null">...</span>
                <button
                    v-else
                    :class="['products-pagination__item button-border-none bg-color-none color-border-color-none cup', { 'active': page === currentPage }]"
                    @click="changePage(page)"
                >
                    {{ page }}
                </button>
            </li>
            <li>
                <button
                    @click="nextPage()" 
                    :disabled="currentPage === totalPages" 
                    class="products-pagination__next button-s text-s bg-color-primary-secondary color-primary h-32px pt-8 pb-8 pl-12 pr-12"
                >
                    Дальше
                </button>
            </li>
        </ul>
    </div>
</template>