<script setup>
const props = defineProps({
    category: {
        type: Object,
        required: true
    },
    level: {
        type: Number,
        default: 1
    }
})

const padding = computed(() => 26 + (props.level - 1) * 16)
</script>

<template>
    <li>
        <NuxtLink 
            :to="`/category/${category.url}/`" 
            class="d-flex j-sb a-center color-hover-primary w-100 gap-16 cup"
            :title="category.card_title ? category.card_title : category.menu_title"
        >
            <span 
                class="products-sidebar__subcategories_item_title cup"
                :style="{ paddingLeft: `${padding}px` }"
            >
                {{ category.seo_title ? category.seo_title : category.menu_title }}
            </span>
            <span class="products-sidebar__subcategories_item_count color-gray700 cup">
                {{ category.all_product_count || '' }}
            </span>
        </NuxtLink>
        <ul v-if="category.children && category.children.length" class="products-sidebar__subcategories_list d-flex f-column text-m lstn gap-8 p-0 mt-12">
            <CategoryItem 
                v-for="child in category.children" 
                :key="child.id" 
                :category="child" 
                :level="level + 1"
            />
        </ul>
    </li>
</template>
  