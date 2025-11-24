<template>
    <section class="pagetitle-wrap mt-16 mob-mt-12 mb-40 mob-mb-28 mob-pl-24 mob-pr-24">
        <div class="container">
            <div class="pagetitle cart-pagetitle d-flex mob-f-column j-start a-center mob-a-start j-sb mob-gap-12">
                <h1 class="title-h1--regular"><slot /></h1>
                <div class="d-flex a-center gap-24">
                    <!-- <button class="button-s button-icon-s icon-16 p-0 h-auto bg-color-none color-primary gap-8">
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--pdf"></use>
                        </svg>
                        Скачать PDF
                    </button> -->
                    <button 
                        @click="printCart" 
                        class="button-s button-icon-s icon-16 p-0 h-auto bg-color-none color-primary gap-8"
                    >
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--print"></use>
                        </svg>
                        Распечатать
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { useCartStore } from '/stores/cart'
const cartStore = useCartStore()


const printCart = () => {
    window.print()
}
</script>

<style>

</style>