<script setup>
const props = defineProps({
    totalItems: {
        type: Number,
        require: true,
        default: () => {}
    },
    totalPages: {
        type: Number,
        require: true,
        default: () => {}
    },
    currentPage: {
        type: Number,
        require: true,
        default: () => {}
    },
    hasMoreItems: {
        type: Boolean,
        require: true,
        default: () => {}
    },
})

const emit = defineEmits(['loadMore'])

const loadMore = () => {
    emit('loadMore')
}
</script>

<template>
    <div 
        v-if="currentPage !== totalPages && totalItems !== 0"
        class="products-loadmore mt-12 mb-12"
    >
        <button 
            @click="loadMore()" 
            class="button-l w-100 bg-color-gray550 bg-color-hover-primary-secondary color-gray900 color-hover-primary"
        >
            Загрузить ещё
        </button>
    </div>
</template>