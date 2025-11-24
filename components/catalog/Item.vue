<script setup>
const img = useImage()
const props = defineProps({
    categories: {
        type: Object,
        required: false,
        default: []
    }
})

const sortedCategories = computed(() => {
    return [...props.categories].sort((a, b) => a.menu_title.localeCompare(b.menu_title))
})

const showMoreSubcategories = ref({})

const toggleMoreSubcategories = (category) => {
    showMoreSubcategories.value[category.id] = !showMoreSubcategories.value[category.id]
}
</script>

<template>
    <div
        v-for="category in sortedCategories"
        :key="category.id"
        ref="catalogItem"
        class="catalog-item"
        @mouseleave="showMoreSubcategories[category.id] = false"
    >
        <div class="catalog-item__header bg-color-gray400">
            <NuxtLink
                :to="`/category/${category.url}/`"
                class="catalog-item__title d-block text-m mob-text-xs color-gray900 color-hover-primary anim-fast h-100 w-100 p-16 mob-p-8 pos-abs l-0 t-0"
                :title="category.card_title ? category.card_title : category.menu_title"
            >
                {{ category.seo_title ? category.seo_title : category.menu_title }}
            </NuxtLink>
            <picture class="catalog-item__image">
                <NuxtImg
                    v-if="category.image && category.image.url"
                    :src="category.image.url"
                    :alt="category.image.alt ? category.image.alt : category.card_title"
                    :title="category.image.title ? category.image.title : category.card_title"
                    :height="80"
                    :width="120"
				    :placeholder="`/tmlt-plug.png`"
                    :modifiers="{ enlarge: true }"
                    fit="inside"
                    loading="lazy"
                    format="webp"
                />
                <NuxtImg
                    v-else
                    src="tmlt-plug.png"
                    :alt="category.card_title ? category.card_title : category.menu_title"
                    :title="category.card_title ? category.card_title : category.menu_title"
                    :modifiers="{ enlarge: true }"
                    :height="80"
                    :width="120"
                    fit="inside"
                    loading="lazy"
                />
            </picture>
        </div>
        <div class="catalog-item__content">
            <ul class="catalog-item__subcategories">
                <li
                    v-for="subcategory in category.subcategories.sort((a, b) => a.menu_title.localeCompare(b.menu_title)).slice(0, showMoreSubcategories[category.id] ? undefined : 3)"
                    :key="subcategory.id"
                    class="text-s color-hover-primary anim-fast"
                >
                    <NuxtLink
                        :to="`/category/${subcategory.url}/`"
                        :title="subcategory.card_title ? subcategory.card_title : subcategory.menu_title"
                    >
                        {{ subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title }}
                    </NuxtLink>
                </li>
            </ul>
            <button
                @click="toggleMoreSubcategories(category)"
                v-if="category.subcategories.length > 0"
                :class="['catalog-item__subcategories_more pl-0 pr-0 text-s color-primary color-hover-gray900 anim-fast', { 'pb-16': category.subcategories.length > 3 }]"
            >
                <template v-if="category.subcategories.length > 3">
                    {{ showMoreSubcategories[category.id] ? 'Скрыть' : `Показать еще ${category.subcategories.length - 3}` }}
                </template>
            </button>
        </div>
    </div>
</template>