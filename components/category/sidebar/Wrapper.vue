<script setup>
const props = defineProps({
    category: {
        type: Object,
        require: true,
        default: () => {}
    },
    menuSubcategories: {
        type: Object,
        require: true,
        default: () => {}
    },
})

const sidebar = ref(null)
const sidebarSubcategoriesWrap = ref(null)
const sidebarSubcategories = ref(null)
const sidebarSubcategoriesHeight = ref(0)
const isSubstrateAreaActive = ref(false)
const maxTitleWidth = ref(0)

// Функция для построения дерева категорий
const buildTree = (categories, parentId = 0) => {
    return categories
        .filter(category => category.parent_id === parentId)
        .map(category => ({
            ...category,
            children: buildTree(categories, category.id)
        }))
}

// Исключаем главную родительскую категорию (с parent_id равным 0)
const filteredCategories = computed(() => {
    const rootCategories = buildTree(props.menuSubcategories || [])
    return rootCategories.length > 0 ? rootCategories[0].children : []
})

const updateSidebarPosition = () => {
    if (!sidebar.value) return
    const sidebarHeight = sidebar.value.offsetHeight
    const viewportHeight = window.innerHeight

    const topOffset = sidebarHeight - viewportHeight

    if (sidebarHeight > viewportHeight) {
        sidebar.value.style.top = `-${ topOffset + 30 }px`
    } else {
        sidebar.value.style.top = '30px'
    }
}


const updateSidebarSubcategoriesHeight = () => {
    if (sidebarSubcategories.value) {
        sidebarSubcategoriesHeight.value = sidebarSubcategories.value.offsetHeight
        sidebarSubcategoriesWrap.value.style.height = (sidebarSubcategoriesHeight.value - 40) + 'px'
    }
}

const calculateMaxTitleWidth = () => {
    if (sidebarSubcategories.value) {
        const titles = sidebarSubcategories.value.querySelectorAll('.products-sidebar__subcategories_item_title')
        
        titles.forEach((title) => {
            title.style.overflowX = 'visible'
        })


        maxTitleWidth.value = Array.from(titles).reduce((maxWidth, title) => {
            const width = title.offsetWidth
            return width > maxWidth ? width : maxWidth
        }, 0)

        titles.forEach((title) => {
            title.style.overflowX = ''
        })
    }
}

const handleMouseOver = () => {
    isSubstrateAreaActive.value = true
    sidebarSubcategories.value.style.width = `${maxTitleWidth.value + 100}px`
}

const handleMouseLeave = () => {
    isSubstrateAreaActive.value = false
    sidebarSubcategories.value.style.width = ''
}

onMounted(() => {
    updateSidebarSubcategoriesHeight()
    calculateMaxTitleWidth()
    window.addEventListener('resize', updateSidebarPosition)
    updateSidebarPosition()
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', updateSidebarPosition)
})

watchEffect(() => sidebarSubcategories.value, () => {
    updateSidebarSubcategoriesHeight()
    calculateMaxTitleWidth()
    updateSidebarPosition()
})
</script>

<template>
    <commonSubstrateArea 
        :isSubstrateAreaActive="isSubstrateAreaActive" 
        @update:isSubstrateAreaActive="isSubstrateAreaActive = $event"
    />
    <div class="products-sidebar__wrap">
        <div ref="sidebar" class="products-sidebar">

            <div class="products-info text-s d-flex f-column gap-4 mb-28" v-html="category.seo_top" v-if="category.seo_top"></div>

            <template v-if="category.type !== 'brand'">
                <div class="products-back">
                    <uiBackButtonIcon link="/catalog/">Во всех категориях</uiBackButtonIcon>
                </div>
            </template>
            <!-- <template v-if="category.type === 'brand'">
                <div class="products-back">
                    <uiBackButtonIcon link="/catalog/">Назад</uiBackButtonIcon>
                </div>
            </template> -->

            <div 
                v-if="filteredCategories.length > 1"
                class="products-sidebar__subcategories_wrap bg-color-gray400 pos-rel mt-24"
                ref="sidebarSubcategoriesWrap"
            >
                <div 
                    class="products-sidebar__subcategories pos-abs" 
                    ref="sidebarSubcategories"
                    @mouseover="handleMouseOver()"
                    @mouseleave="handleMouseLeave()"
                >
                    <template 
                        v-for="(subcategory, index) in menuSubcategories" 
                        :key="subcategory.id"
                    >
                        <NuxtLink
                            v-if="index === 0"
                            :to="`/category/${subcategory.url}/`"
                            class="products-sidebar__subcategories_title d-block title-h5 color-hover-primary anim-fast w-100"
                        >
                            {{ subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title }}
                        </NuxtLink>
                    </template>
                    <ul class="products-sidebar__subcategories_list d-flex f-column text-m lstn gap-8 p-0 mt-12">
                        <categorySidebarMenuCategoryItem 
                            v-for="subcategory in filteredCategories" 
                            :key="subcategory.id" 
                            :category="subcategory"  
                            :level="1"
                        />
                    </ul>
                </div>
            </div>

            <!-- <categorySidebarFilters /> -->

            <div class="products-excerpt text-s color-gray600 mt-28" v-html="category.seo_bottom" v-if="category.seo_bottom"></div>
            
        </div>
    </div>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
%text-ellipsis {
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow-x: hidden;
}

.products {
    &-sidebar {
        position: sticky;
        &__wrap {
            z-index: 210;
        }
        &__subcategories {
            top: -20px;
            width: 100%;
            padding: 20px 0 20px 0;
            background: $gray400;
            border-radius: 20px;
            z-index: 120;
            transition: $animation-slow;
            &_title {
                @extend %text-ellipsis;
            }
            &_item {
                &_title {
                    @extend %text-ellipsis;
                }
            }
            &:hover {
                padding: 20px;
                background: $gray200;
                transition: $animation-slow;
            }
            &_wrap {
                z-index: 10;
            }
        }
    }
    &-excerpt {
        z-index: 1;
    }
}
</style>