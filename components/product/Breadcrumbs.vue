<template>
    <section class="breadcrumbs-wrap mb-12">
        <div class="container">
            <div class="breadcrumbs">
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
                    <li><span class="breadcrumbs-devider">—</span></li>
                    <li>
                        <NuxtLink 
                            :to="`/product/${product.url}/`"
                            :title="product.card_title ? product.card_title : product.menu_title"
                            class="breadcrumbs-last"
                        >
                            <span>{{ product.menu_title }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    breadcrumbs: {
        type: Object,
        require: true,
        default: () => {}
    },
    product: {
        type: Object,
        require: true,
        default: () => {}
    }
})
</script>