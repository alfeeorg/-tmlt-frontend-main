<template>
    <section 
        v-if="category.all_product_count != 0"
        class="products-pdf__wrap mt-20 mb-24 mob-mt-12 mob-mb-12"
    >
        <div class="container">
            <div class="products-pdf d-flex a-center gap-12 mob-f-column mob-a-start">
                <PopupPDF :category="category" />
                <!-- <PopupPDFnew :category="category" /> -->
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
    }
})
</script>

<style>

</style>