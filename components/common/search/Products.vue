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

// Объединяем и удаляем дубликаты по url
const combinedResults = computed(() => {
    const combined = [...props.searchStore.synonyms, ...props.searchStore.products]
    const seen = new Set()

    return combined.filter(item => {
    if (!item.url || seen.has(item.url)) return false
        seen.add(item.url)
        return true
    })
})
</script>

<template>
<div class="search-popup__results_products_wrap">
    <div class="search-popup__title pl-16 pt-4 pb-4 mb-10">
        <span class="title-h5 mb-4">Товары</span>
    </div>
    <div class="search-popup__results_products">
        <div class="d-flex f-column">
            <NuxtLink
                v-for="product in combinedResults"
                :key="product.id"
                :to="`/product/${product.url}/`"
                :title="product.card_title ? product.card_title : product.menu_title"
                @click="$emit('addToHistory', searchQuery)"
                class="search-products__item d-flex f-row a-center bg-color-hover-gray300 border-radius-12 cup pos-rel w-100 gap-10 pt-8 pb-8 pl-16 pr-16 mob-pl-12 mob-pr-12 mob-pt-6 mob-pb-6"
            >
                <div class="search-products__item_image bg-color-gray400 border-radius-6 overflow-hidden w-64px h-64px mw-64px mob-w-32px mob-mw-32px mob-h-32px">
                    <picture class="d-block w-100 h-100">
                        <NuxtImg
                            v-if="product.image && product.image.url"
                            :src="product.image.url"
                            :alt="product.image.alt ? product.image.alt : product.card_title"
                            :title="product.image.title ? product.image.title : product.card_title"
                            :height="64"
                            :width="64"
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
                            :alt="product.card_title ? product.card_title : product.menu_title"
                            :title="product.card_title ? product.card_title : product.menu_title"
                            :height="64"
                            :width="64"
                            :modifiers="{ enlarge: true }"
                            fit="inside"
                            class="w-100 h-100 p-6"
                        />
                    </picture>
                </div>
                <div class="search-products__item_content d-flex f-column">
                    <span class="text-s color-gray700 cup mb-6">Артикул:&nbsp;<span v-html="highlightMatches(product.article, searchQuery)"></span></span>
                    <span
                        class="search-products__item_name cup text-m"
                        v-html="highlightMatches(product.seo_title ? product.seo_title.split(',').join(', ') : product.menu_title.split(',').join(', '), searchQuery)"
                    ></span>
                    <template v-if="product.price === '0.00' || !product.price">
                        <span class="title-h5 cup mt-6">По запросу</span>
                    </template>
                    <template v-else>
                        <span class="title-h5 cup mt-6">{{ priceFormat(product.price) }} ₽</span>
                    </template>
                </div>
            </NuxtLink>
        </div>
    </div>
</div>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.column_scrolled {
    .search-popup__results_products {
        @media screen and (min-width: $mobile) {
            height: calc(100% - 39px);
            overflow-y: scroll;
        }
    }
}
</style>