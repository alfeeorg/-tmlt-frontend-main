<script setup>
const props = defineProps({
    qtyLoaderItems: {
        type: Number,
        required: true,
        default: 5
    },
})
</script>

<template>
    <div class="subcategories subcategories-loader d-flex h-68px">
        <div 
            v-for="item in qtyLoaderItems" 
            :key="item" 
            class="subcategories-item subcategories-loader__item d-flex a-center flex-1 bg-color-gray200 gap-8 p-10 border-radius-12 cup"
        >
            <div class="subcategories-item__image">
                <div class="d-block w-48px h-48px border-radius-6 block-preloader"></div>
            </div>
            <div class="subcategories-item__content d-flex f-column gap-2 w-100">
                <div class="subcategories-item__title h-30px w-100 block-preloader"></div>
                <div class="subcategories-item__counter h-16px w-40 block-preloader"></div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.subcategories {
    &-loader {
        gap: 12px;
        @media screen and (max-width: $mobile) {
            width: 190%;
        }
        &__item {
            @media screen and (max-width: $mobile) {
                display: none;
                &:nth-child(1),
                &:nth-child(2) {
                    display: flex;
                }
            }
        }
    }
}
</style>