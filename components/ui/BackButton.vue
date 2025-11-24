<template>
    <div class="back-button">
        <NuxtLink :to="link" class="text-s color-primary color-hover-gray900">
            <slot />
        </NuxtLink>
    </div>
</template>

<script>
export default {
    props: {
        link: String,
    },
}
</script>