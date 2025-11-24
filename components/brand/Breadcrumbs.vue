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
                            :to="`/brand/${data.url}/`"
                            :title="data.card_title ? data.card_title : data.menu_title"
                        >
                            <span>{{ data.menu_title }}</span>
                        </NuxtLink>
                    </li>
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
    data: {
        type: Object,
        require: true,
        default: () => {}
    },
})

console.log(props.data)

const productsCount = props.data.all_product_count
const productTitles = ['наименование', 'наименования', 'наименований']
const productDeclension = declensionOfNumber(productsCount, productTitles)
</script>

<style>

</style>