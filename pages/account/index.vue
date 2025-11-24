<script setup>
definePageMeta({
    layout: "minimal",
    middleware: ['auth']
})

useHead({
    htmlAttrs: { 'data-account-page': true },
    title: 'Личный кабинет',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Личный кабинет' },
        { name: 'description', content: 'Личный кабинет' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Личный кабинет',
        },
    ],
})

const activeTab = ref('userdata')
const tabs = [
    { id: 'userdata', name: 'Личные данные' },
    { id: 'orders', name: 'Заказы' },
]
const changeTab = (tabId) => {
    activeTab.value = tabId
}
</script>

<template>
    <PageTitle>Личный кабинет</PageTitle>
    <section class="account-wrap">
        <div class="container">
            <div class="account">
                <accountSidebar :activeTab="activeTab" :tabs="tabs" @changeTab="changeTab"/>
                <accountContent :activeTab="activeTab" />
            </div>
        </div>
    </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
[data-account-page] {
    
}
</style>