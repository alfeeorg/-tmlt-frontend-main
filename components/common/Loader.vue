<template>
    <ClientOnly>
        <div class="loader d-flex a-center j-center w-100 h-100">
            <Vue3Lottie
                animationLink="https://lottie.host/b28a7d7d-e7fa-4841-9070-3efe8048e5bb/o2hTujFZng.json"
                :height="h"
                :width="w"
            />
        </div>
    </ClientOnly>
</template>

<script setup>
const props = defineProps({
    h: {
        type: Number,
        require: true,
        default: 200
    },
    w: {
        type: Number,
        require: true,
        default: 200
    }
})
</script>

<style>

</style>