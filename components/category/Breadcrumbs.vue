<template>
    <section class="breadcrumbs-wrap mb-12">
        <div class="container">
            <div class="breadcrumbs breadcrumbs-products">
                <ul>
                    <li>
                        <NuxtLink 
                            to="/"
                            title="Главная"
                        >
                            <span>Главная</span>
                        </NuxtLink>
                    </li>
                    <li><span class="breadcrumbs-devider">—</span></li>
                    <li>
                        <NuxtLink 
                            to="/catalog/"
                            title="Каталог"
                        >
                            <span>Каталог</span>
                        </NuxtLink>
                    </li>
                    <template v-for="breadcrumb in breadcrumbs" :key="breadcrumb.id">
                        <li><span class="breadcrumbs-devider">—</span></li>                    
                        <li>
                            <NuxtLink 
                                :to="`/category/${breadcrumb.url}/`"
                                :title="breadcrumb.card_title ? breadcrumb.card_title : breadcrumb.menu_title"
                            >
                                <span>{{ breadcrumb.menu_title }}</span>
                            </NuxtLink>
                        </li>
                    </template>
                </ul>
                <p 
                    v-show="productsCount > 0" 
                    class="breadcrumbs-products__counter"
                >
                    <span>{{ productsCount }}</span>&nbsp;{{ productDeclension }}
                </p>                
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    category: {
        type: Object,
        require: true,
        default: () => {}
    },
    breadcrumbs: {
        type: Object,
        require: true,
        default: () => {}
    }
})

const productsCount = props.category.all_product_count
const productTitles = ['наименование', 'наименования', 'наименований']
const productDeclension = declensionOfNumber(productsCount, productTitles)
</script>

<style>

</style>