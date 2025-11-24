<template>
    <template v-if="auth.isLoggedIn">
        <Teleport to="body">
            <div class="popup-control__wrap d-flex f-column bg-color-gray500 border-radius-10 pos-fix">
                <a 
                    :href="`${config.public.api_url_common}`" 
                    class="text-m color-primary color-hover-gray900 p-10"
                    target="_blank"
                >
                    Редактировать
                </a>
            </div>
        </Teleport>
    </template>
</template>

<script setup>
import { useAuthStore } from "~/stores/useAuthStore"
const config = useRuntimeConfig()
const auth = useAuthStore()
</script>

<style lang="scss" scoped>
.popup {
    &-control {
        &__wrap {
            width: auto;
            right: 20px;
            top: 50%;
        }
    }
}
</style>