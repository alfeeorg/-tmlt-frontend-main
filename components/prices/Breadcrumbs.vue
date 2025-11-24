<script setup>
const props = defineProps({
    data: {
        type: Object,
        require: true,
        default: () => {}
    },
})
const dataCategory = props.data
</script>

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
                            to="/prices/"
                            title="Цены"
                        >
                            <span>Цены</span>
                        </NuxtLink>
                    </li>
                    <li><span class="breadcrumbs-devider">—</span></li>
                    <li>
                        <NuxtLink 
                            :to="'/prices/' + dataCategory.url + '/'"
                            :title="dataCategory.card_title ? dataCategory.card_title : dataCategory.menu_title"
                        >
                            <span>{{ dataCategory.menu_title }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>