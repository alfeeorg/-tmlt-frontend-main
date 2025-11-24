<script setup>
const props = defineProps({
    categories: {
        type: Object,
        required: true
    },
})
</script>

<template>
    <div class="catalog-menu__right">
        <div class="catalog-menu__subcategories_wrap">
            <div
                v-for="(category, index) in categories"
                :key="category.id"
                :class="{ active: activeCategory === category.id || index === activeLoadCategory }"
                class="catalog-menu__subcategories"
            >
                <span class="catalog-menu__subcategories_title title-h2">{{ category.seo_title ? category.seo_title : category.menu_title }}</span>
                <div
                    v-if="category.subcategories.length !== 0"
                    class="catalog-menu__subcategories_list mt-40"
                >
                    <div
                        v-for="subcategory in category.subcategories.sort((a, b) => a.menu_title.localeCompare(b.menu_title))"
                        :key="subcategory.id"
                        class="catalog-menu__subcategories_item d-flex f-row a-center gap-16"
                    >
                        <div class="catalog-menu__subcategories_image w-60px mw-60px h-60px">
                            <NuxtLink
                                :to="`/category/${subcategory.url}/`"
                                @click="catalogClose()"
                                class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden"
                            >
                                <picture class="d-block w-100 h-100">
                                    <NuxtImg
                                        v-if="subcategory.image && subcategory.image.url"
                                        :src="subcategory.image.url"
                                        :alt="subcategory.image.alt ? subcategory.image.alt : subcategory.card_title"
                                        :title="subcategory.image.title ? subcategory.image.title : subcategory.card_title"
                                        :height="60"
                                        :width="60"
                                        :placeholder="`/tmlt-plug.png`"
                                        fit="inside"
                                        format="webp"
                                        class="w-100 h-100"
                                    />
                                    <NuxtImg
                                        v-else
                                        src="tmlt-plug.png"
                                        :alt="subcategory.card_title ? subcategory.card_title : subcategory.menu_title"
                                        :title="subcategory.card_title ? subcategory.card_title : subcategory.menu_title"
                                        :height="60"
                                        :width="60"
                                        fit="inside"
                                        class="w-100 h-100"
                                    />
                                </picture>
                            </NuxtLink>
                        </div>
                        <div class="catalog-menu__subcategories_content">
                            <NuxtLink
                                :to="`/category/${subcategory.url}/`"
                                @click="catalogClose()"
                                class="text-m color-gray900 color-hover-primary"
                                :title="subcategory.card_title ? subcategory.card_title : subcategory.menu_title"
                            >
                                {{ subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title }}
                            </NuxtLink>
                        </div>
                    </div>
                </div>
                <div
                    v-else
                    class="catalog-menu__subcategories_list mt-40"
                >
                    <span>Нет подкатегорий</span>
                </div>
            </div>
        </div>
    </div>
</template>