<template>
    <div 
        v-if="content"
        class="static-content__wrap"
    >
        <div class="container">
            <div class="static-content" v-html="content"></div>
        </div>
    </div> 
</template>

<script setup>
const props = defineProps({
    content: {
        type: String,
        require: true,
        default: () => {}
    }
})

</script>

<style lang="scss">

</style>