<script setup>

</script>

<template>
    <section class="products-fastlinks__wrap mt-24">
        <div class="container">
            <div class="products-fastlinks d-flex a-center pos-rel h-32px">
                <commonFastLinks :qtyLoaderItems="7" />
            </div>
        </div>
    </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

.products {
    &-fastlinks {
        &__wrap {
            @media screen and (max-width: $mobile) {
                .container {
                    padding: 0;
                }
            }
        }
    }
}
</style>