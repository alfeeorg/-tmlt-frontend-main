<template>
    <div
        ref="catalogItem"
        class="catalog-item"
    >
        <div class="catalog-item__header bg-color-gray400 cup">
            <NuxtLink
                :to="`/category/${category.url}/`"
                class="catalog-item__title d-block text-m mob-text-xs color-gray900 color-hover-primary cup anim-fast h-100 w-100 p-16 mob-p-8 pos-abs l-0 t-0"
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
                    format="webp"
                />
                <NuxtImg
                    v-else
                    src="tmlt-plug.png"
                    :alt="category.card_title ? category.card_title : category.menu_title"
                    :title="category.card_title ? category.card_title : category.menu_title"
                    :height="80"
                    :width="80"
                    :modifiers="{ enlarge: true }"
                    fit="inside"
                    class="w-100 h-100 p-10"
                />
            </picture>
        </div>
    </div>
</template>

<script setup>
const img = useImage()

const props = defineProps({
    category: {
        type: Object,
        require: true,
        default: () => { }
    }
})
</script>