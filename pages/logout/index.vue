<script setup>
definePageMeta({
    layout: "login",
})

useHead({
    htmlAttrs: { 'data-logout-page': true },
    title: 'Выход - Титан Монолит',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Выход - Титан Монолит' },
        { name: 'description', content: 'Выход - Титан Монолит' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Выход - Титан Монолит',
        },
    ],
})
</script>

<template>
    <section class="login-wrap d-flex a-center j-center">
        <div class="login d-flex f-column a-center gap-20">
            <div class="login-logo w-100px h-50px">
                <svg>
                    <use xlink:href="/sprite.svg#sprite--logo"></use>
                </svg>
            </div>
        </div>
    </section>
</template>
  
<style lang="scss" scoped>

</style>