<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/forgotPassFormData'
import { forgotPassRules } from '/forms/rules/forgotPassValidationRules'

definePageMeta({
    layout: "login",
})

useHead({
    htmlAttrs: { 'data-forgot-page': true },
    title: 'Восстановление пароля - Титан Монолит',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Восстановление пароля - Титан Монолит' },
        { name: 'description', content: 'Восстановление пароля - Титан Монолит' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Восстановление пароля - Титан Монолит',
        },
    ],
})

// Валидация формы и отправка
const rules = computed(() => {
    return forgotPassRules
})

const v$ = useVuelidate(rules, formData)

// Отправка формы
const submitForm = () => {
    v$.value.$validate()
    if (v$.value.$errors.length < 1) {

        let dataForm = new FormData()
        let formKeys = Object.keys(formData)

        for (let i = 0; i < formKeys.length; i++) {
            let key = formKeys[i] + ''
            let value = formData[formKeys[i]]

            if (value) {
                dataForm.append(key, value)
            }
        }

        fetch(config.public.API_URL_CHECKOUT, {
            method: 'POST',
            body: dataForm
        })
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            if (data.status === 200) {
                
            } else {
                
            }
        })
        .catch(error => {
            console.error(error)
        })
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
            <form 
                @submit.prevent="submitForm" 
                class="d-flex f-column bg-color-gray200 border-radius-20 gap-20 p-40"
            >
                <span class="title-h4">Восстановление пароля</span>
                <uiInputField 
                    v-model="formData.email"
                    label="Email" 
                    type="email" 
                    name="email" 
                    placeholder="Email" 
                    id="email"
                    :class="{
                        'input-error' :v$.email.$error
                    }" 
                />
                <button type="submit" class="button-l w-100">Отправить</button>
                <div class="auth-interactive d-flex f-row a-center j-center">
                    <NuxtLink to="/login" class="text-m color-primary">Вернуться ко входу</NuxtLink>
                </div>
            </form>
        </div>
    </section>
</template>
  
<style lang="scss" scoped>

</style>