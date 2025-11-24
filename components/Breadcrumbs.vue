<script setup>
const props = defineProps({
    data: {
        type: Object,
        require: true,
        default: () => {}
    }
})
const dataPage = props.data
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
                            :to="'/' + dataPage?.url + '/'"
                            :title="dataPage?.pagetitle"
                        >
                            <span>{{ dataPage?.pagetitle }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>