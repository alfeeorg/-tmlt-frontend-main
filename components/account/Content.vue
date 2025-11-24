<template>
    <div class="account-content" id="tabs">
        {{ auth.user }}
        <div class="account-content__tabs">
            <accountTabUserData :class="{ active: activeTab === 'userdata' }" />
            <accountTabOrders :class="{ active: activeTab === 'orders' }" />
        </div>
    </div>
</template>

<script setup>
import { useAuthStore } from '/stores/useAuthStore'

const auth = useAuthStore()
const props = defineProps({
    activeTab: {
        type: String,
        required: true
    },
})
</script>