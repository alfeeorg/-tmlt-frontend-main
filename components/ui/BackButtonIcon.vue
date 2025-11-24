<template>
    <NuxtLink :to="link" class="button-s button-icon-s icon-16 bg-color-none color-primary gap-4 p-0 h-auto">
        <svg>
            <use xlink:href="/sprite.svg#sprite--arrow1-left"></use>
        </svg>
        <slot />
    </NuxtLink>
</template>

<script>
export default {
    props: {
        link: String,
    },
}
</script>

<style>

</style>