<script setup>
const props = defineProps({
    searchQuery: {
        type: String,
        required: true
    },
    searchStore: {
        type: Object,
        required: true
    }
})

const addToHistory = (query) => {
    emit('addToHistory', query)
}
</script>

<template>
    <div
        v-if="searchStore.categories.length !== 0"
        :class="['search-popup__results_categories_wrap', { column_scrolled: searchStore.categories.length > 3, '--h-max': searchStore.categories.length <= 3 }]"
    >
        <div class="search-popup__title pl-16 pt-4 pb-4 mb-10">
            <span class="title-h5 mb-4">Категории</span>
        </div>
        <div class="search-popup__results_categories">
            <div class="d-flex f-column">
                <NuxtLink
                    v-for="category in searchStore.categories"
                    :key="category.id"
                    :to="`/category/${category.url}/`"
                    :title="category.card_title ? category.card_title : category.menu_title"
                    @click="$emit('addToHistory', searchQuery)"
                    class="search-categories__item d-flex f-row a-center bg-color-hover-gray300 color-hover-primary icon-16 border-radius-10 pos-rel w-100 gap-8 pt-10 pb-10 pl-16 pr-16 mob-pl-12 mob-pr-12 mob-pt-6 mob-pb-6"
                >
                    <div class="search-categories__item_image bg-color-gray400 border-radius-4 overflow-hidden mw-32px w-32px h-32px">
                        <picture class="d-block w-100 h-100">
                            <NuxtImg
                                v-if="category.image && category.image.url"
                                :src="category.image.url"
                                :alt="category.image.alt ? category.image.alt : category.card_title"
                                :title="category.image.title ? category.image.title : category.card_title"
                                :height="32"
                                :width="32"
                                :modifiers="{ enlarge: true }"
                                placeholder="/tmlt-plug.png"
                                fit="inside"
                                loading="lazy"
                                format="webp"
                                class="w-100 h-100"
                            />
                            <NuxtImg
                                v-else
                                src="tmlt-plug.png"
                                :alt="category.card_title ? category.card_title : category.menu_title"
                                :title="category.card_title ? category.card_title : category.menu_title"
                                :height="32"
                                :width="32"
                                :modifiers="{ enlarge: true }"
                                fit="inside"
                                class="w-100 h-100 p-5"
                            />
                        </picture>
                    </div>
                    <span
                        class="text-m cup"
                        v-html="highlightMatches(category.seo_title ? category.seo_title : category.menu_title, searchQuery)"
                    ></span>
                </NuxtLink>
            </div>
        </div>
    </div>
    <div
        v-if="searchStore.priceCategories.length !== 0"
        :class="['search-popup__results_prices_wrap', { column_scrolled: searchStore.priceCategories.length > 2 && searchStore.categories.length > 0, '--h-max': searchStore.priceCategories.length <= 2 && searchStore.categories.length <= 0 }]"
    >
        <div class="search-popup__title pl-16 pt-4 pb-4 mb-10">
            <span class="title-h5 mb-4">Цены</span>
        </div>
        <div class="search-popup__results_prices">
            <div class="d-flex f-column">
                <NuxtLink
                    v-for="category in searchStore.priceCategories"
                    :key="category.id"
                    :to="`/prices/${category.url}/`"
                    :title="category.card_title ? category.card_title : category.menu_title"
                    @click="$emit('addToHistory', searchQuery)"
                    class="search-price__prices_item d-flex f-row a-center bg-color-hover-gray300 color-hover-primary icon-16 border-radius-10 pos-rel w-100 gap-8 pt-10 pb-10 pl-16 pr-16 mob-pl-12 mob-pr-12 mob-pt-6 mob-pb-6"
                >
                    <span
                        class="text-m cup"
                        v-html="`Цены на ` + highlightMatches(category.seo_title ? category.seo_title : category.menu_title, searchQuery)"
                    ></span>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.--h-max {
    height: max-content !important;
    flex: none !important;
}
.search {
    &-popup {
        &__results {
            &_categories {
                &_wrap {
                    flex: 1;
                    overflow-y: hidden;
                }
            }
            &_prices {
                &_wrap {
                    height: max-content;
                    overflow-y: hidden;
                }
            }
        }
    }
}

.column_scrolled {
    .search-popup__results_categories {
        @media screen and (min-width: $mobile) {
            height: calc(100% - 39px);
            overflow-y: scroll;
        }
    }
    .search-popup__results_prices {
        @media screen and (min-width: $mobile) {
            height: 100%;
            max-height: 80px;
            overflow-y: scroll;
        }
    }
}
</style>