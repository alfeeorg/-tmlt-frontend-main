<script setup>
const props = defineProps({
    title: {
        type: String,
        default: ''
    }
})
</script>

<template>
    <section class="homepage-section__wrap">
        <div class="container">
            <div class="homepage-section">
                <div class="homepage-section__title">
                    <h1>{{ title }}</h1>
                </div>
                <div class="homepage-section__search">
                    <commonSearchWrapper />
                </div>
                <div class="homepage-section__fastlinks d-flex a-center pos-rel h-32px">
                    <commonFastLinks :qtyLoaderItems="5" />
                </div>
            </div>
        </div>
    </section>
</template>