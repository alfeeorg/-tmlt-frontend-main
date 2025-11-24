<script setup>
const props = defineProps({
    categories: {
        type: Object,
        required: true
    },
})
</script>

<template>
    <div class="catalog-menu__left">
        <div class="catalog-menu__left_link">
            <NuxtLink
                to="/catalog"
                class="d-flex a-center w-100 gap-12 icon-16 cup"
                title="Перейти ко всем категориям"
                @click="catalogClose()"
            >
                <span class="text-s cup w-100 text-left">
                    Перейти ко всем категориям
                </span>
                <svg>
                    <use xlink:href="/sprite.svg#sprite--arrow1-right"></use>
                </svg>
            </NuxtLink>
        </div>
        <ul class="catalog-menu__left_list lstn p-0 d-flex f-column">
            <li
                v-for="(category, index) in categories"
                :key="category.id"
            >
                <NuxtLink
                    :to="`/category/${category.url}/`"
                    :class="{ active: activeCategory === category.id || index === activeLoadCategory }"
                    class="catalog-menu__left_item d-flex a-center w-100 gap-12 icon-16 cup"
                    :title="category.card_title ? category.card_title : category.menu_title"
                    @mouseover="showCategory(category.id)"
                    @click="catalogClose()"
                >
                    <picture class="d-block w-24px mw-24px h-24px bg-color-gray200 border-radius-6 overflow-hidden">
                        <NuxtImg
                            v-if="category.image && category.image.url"
                            :src="category.image.url"
                            :alt="category.image.alt ? category.image.alt : category.card_title"
                            :title="category.image.title ? category.image.title : category.card_title"
                            :height="24"
                            :width="24"
                            :placeholder="`/tmlt-plug.png`"
                            :modifiers="{ enlarge: true }"
                            fit="inside"
                            format="webp"
                            class="w-100 h-100"
                        />
                        <NuxtImg
                            v-else
                            src="tmlt-plug.png"
                            :alt="category.card_title ? category.card_title : category.menu_title"
                            :title="category.card_title ? category.card_title : category.menu_title"
                            :height="24"
                            :width="24"
                            fit="inside"
                            class="w-100 h-100"
                        />
                    </picture>
                    <span class="text-s cup w-100 text-left">{{ category.seo_title ? category.seo_title : category.menu_title }}</span>
                    <svg>
                        <use xlink:href="/sprite.svg#sprite--arrow1-right"></use>
                    </svg>
                </NuxtLink>
            </li>
        </ul>
    </div>
</template>