<template>
    <div class="fixed-minicart__wrap d-flex pos-fix r-40 b-40 lapL-r-24 lapL-b-24 mob-r-10 mob-b-10" v-if="cartStore.totalItemsCounts() > 0">
        <!-- <div class="fixed-minicart__list">
            <div class="fixed-minicart__item">
                <NuxtLink :to="`/product/`"></NuxtLink>
            </div>
        </div> -->
        <NuxtLink 
            to="/cart/" 
            class="fixed-minicart d-flex a-center j-center w-56px h-56px bg-color-gray200 border-radius-100 icon-32 pos-rel cup"
        >
            <span 
                class="fixed-minicart__counter d-flex a-center j-center text-s color-gray200 bg-color-primary border-radius-100 pos-abs cup"
            >
                {{ cartStore.totalItemsCounts() }}
            </span>
            <svg class="color-primary">
                <use xlink:href="/sprite.svg#sprite--cart"></use>
            </svg>
        </NuxtLink>
    </div>
</template>

<script setup>
import { useCartStore } from '/stores/cart'
const cartStore = useCartStore()
</script>