<script setup>
import { useAuthStore } from '/stores/useAuthStore'

const props = defineProps({
    activeTab: {
        type: String,
        required: true
    },
    tabs: {
        type: String,
        required: true
    }
})

const changeTab = (tabId) => {
    emit('changeTab', tabId)
}

const auth = useAuthStore()

async function handleLogout() {
    await auth.logout()
}
</script>

<template>
    <div class="account-sidebar__wrap">
        <div class="account-sidebar">
            <div class="account-sidebar__tabs d-flex f-column gap-12">
                <button 
                    v-for="tab in tabs"
                    :key="tab.id"
                    @click="$emit('changeTab', tab.id)"
                    :class="['account-sidebar__tabs_item button-s bg-color-gray500 color-gray900 bg-color-hover-primary-secondary color-hover-primary w-100', { 'active': activeTab === tab.id }]"
                >
                    {{ tab.name }}
                </button>
                <button 
                    v-if="auth.isLoggedIn"
                    @click="handleLogout"
                    class="account-sidebar__tabs_item button-s bg-color-primary color-gray200 bg-color-hover-gray500 color-hover-gray900 w-100"
                >
                    Выйти
                </button>   
            </div>
        </div>
    </div>
</template>

<style>

</style>