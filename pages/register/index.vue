<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/registerFormData'
import { registerRules } from '/forms/rules/registerValidationRules'
import { useAuthStore } from '/stores/useAuthStore'

definePageMeta({
    layout: "login",
    middleware: "auth"
})

useHead({
    htmlAttrs: { 'data-register-page': true },
    title: 'Регистрация - Титан Монолит',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Регистрация - Титан Монолит' },
        { name: 'description', content: 'Вход - Титан Монолит' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Регистрация - Титан Монолит',
        },
    ],
})

// Валидация формы и отправка
const rules = computed(() => {
    return registerRules
})

const v$ = useVuelidate(rules, formData),
      auth = useAuthStore()

const errors = ref()
async function handleRegister() {
    v$.value.$validate()
    if (v$.value.$errors.length < 1) {
        const { error } = await auth.register(formData)
        if (!error.value) {
            navigateTo('/account')
        }
        errors.value = error?.value?.data?.message
    }
}
</script>

<template>
    <section class="auth-wrap d-flex a-center j-center">
        <div class="auth d-flex f-column a-center gap-20">
            <NuxtLink to="/" class="auth-logo w-100px h-50px">
                <svg>
                    <use xlink:href="/sprite.svg#sprite--logo"></use>
                </svg>
            </NuxtLink>
            <div 
                v-if="errors" 
                class="auth-errors d-flex j-center a-center bg-color-error3 border-radius-8 w-100 h-50px"
            >
                <span class="title-h5--regular color-gray200">{{ errors }}</span>
            </div>
            <form 
                @submit.prevent="handleRegister" 
                class="d-flex f-column bg-color-gray200 border-radius-20 gap-20 p-40"
            >
                <uiInputField 
                    v-model="formData.userdataFIO"
                    label="Имя, фамилия и отчество" 
                    type="text" 
                    name="name" 
                    placeholder="Имя, фамилия и отчество" 
                    id="name"
                    :class="{
                        'input-error': v$.userdataFIO.$error
                    }" 
                />
                <uiInputField 
                    v-model="formData.userdataEmail"
                    label="Email" 
                    type="email" 
                    name="email" 
                    placeholder="Email" 
                    id="email"
                    :class="{
                        'input-error': v$.userdataEmail.$error
                    }" 
                />
                <uiInputField 
                    v-model="formData.userdataPassword"
                    label="Пароль" 
                    type="password" 
                    name="password" 
                    placeholder="Пароль" 
                    id="password"
                    :class="{
                        'input-error': v$.userdataPassword.$error
                    }" 
                />
                <!-- <uiInputField 
                    v-model="formData.passwordConfirmation"
                    label="Повторите пароль" 
                    type="password" 
                    name="password_confirmation" 
                    placeholder="Повторите пароль" 
                    id="password_confirmation"
                    :class="{
                        'input-error': v$.passwordConfirmation.$error
                    }" 
                /> -->
                <button class="button-l w-100">Зарегистрироваться</button>
                <div class="auth-interactive d-flex f-row a-center j-center">
                    <span>Уже есть аккаунт? <NuxtLink to="/login" class="text-m color-primary">Войти</NuxtLink></span>
                </div>
            </form>
        </div>
    </section>
</template>
  
<style lang="scss" scoped>

</style>