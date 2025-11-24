<script setup>
const props = defineProps({
    searchQuery: {
        type: String,
        required: true
    },
    searchStore: {
        type: Object,
        required: true
    },
    scrolled: {
        type: Number,
        required: false,
    }
})

const searchFromHistory = (query) => {
    emit('searchFromHistory', query)
}

const removeFromHistory = (query) => {
    emit('removeFromHistory', query)
}
</script>

<template>
    <div 
        v-if="searchStore.searchHistory.length !== 0"
        :class="[
            'search-popup__results_history', 
            { column_scrolled: searchStore.searchHistory.length > 3 && searchStore.categories.length > 0 && searchStore.priceCategories.length > 0 },
            { column_scrolled: searchStore.searchHistory.length > scrolled}
        ]"
    >
        <div class="search-popup__title pl-16 pt-4 pb-4 mb-10">
            <span class="title-h5 mb-4">История ваших запросов</span>
        </div>
        <div class="search-popup__results_history_items d-flex f-column">
            <div 
                v-for="(item, index) in searchStore.searchHistory"
                :key="index"
                class="search-history__item d-flex f-row a-center bg-color-hover-gray300 icon-16 border-radius-10 pos-rel w-100 h-40px"
            >
                <span
                    @click="$emit('searchFromHistory', item)"
                    class="search-history__item_query d-flex f-row a-center color-hover-primary gap-8 w-100 pt-10 pb-10 pl-16 mob-pl-12 mob-pt-6 mob-pb-6"
                    :title="item"
                >
                    <svg>
                        <use xlink:href="/sprite.svg#sprite--history-time"></use>
                    </svg>
                    <span class="text-m" v-html="highlightMatches(item, searchQuery)"></span>
                </span>
                <button 
                    @click.stop="$emit('removeFromHistory', item)"
                    type="button"
                    class="search-history__item_delete d-flex a-center bg-color-none color-hover-primary button-border-none cup h-40px pt-10 pb-10 pl-16 pr-16 mob-pt-6 mob-pb-6 mob-pl-12 mob-pr-12"
                    title="Удалить"
                >
                    <svg>
                        <use xlink:href="/sprite.svg#sprite--cross"></use>
                    </svg>
                </button>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.column_scrolled {
    .search-popup__results_history_items {
        @media screen and (min-width: $mobile) {
            height: 100%;
            max-height: 120px;
            overflow-y: scroll;
        }
    }
}
</style>