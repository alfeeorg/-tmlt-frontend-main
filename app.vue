<script setup>
getContacts() // Загрузка контактов
getRequisites() // Загрузка реквизитов
getCategoriesMenu() // Загрузка категорий для меню
getAllCountResources() // Загрузка количества товаров и категорий
</script>

<template>
    <div>
        <NuxtLoadingIndicator
            :color="false"
            class="bg-color-primary"
        />
        <NuxtLayout>
            <NuxtPage />
            <NuxtNotifications
                position="top right"
                :speed="600"
            />
        </NuxtLayout>
    </div>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

::-webkit-scrollbar-track {
	-webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.05);
	background-color: $gray400;
    border-radius: 4px;
}

::-webkit-scrollbar {
	width: 6px;
	background-color: $gray400;
}

::-webkit-scrollbar-thumb {
    height: 40px;
    border-radius: 4px;
	background-color: $gray700;
    transition: $animation-fast;
    cursor: pointer;
    &:hover {
        background-color: $gray800;
        transition: $animation-fast;
    }
}

.page-enter-active,
.page-leave-active,
.layout-enter-active,
.layout-leave-active {
    transition: opacity .3s;
}

.page-enter,
.page-leave-active,
.layout-enter,
.layout-leave-active {
    opacity: 0;
}

.vue-notification-group {
    @media screen and (max-width: $mobile) {
        width: 100% !important
    }
}
</style>