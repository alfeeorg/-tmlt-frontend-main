<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/productsFormData'
import { baseRules, fileRules } from '/forms/rules/formsValidationRules'
const { notify } = useNotification()
const config = useRuntimeConfig()

const props = defineProps({
    popupType: {
        type: String,
        required: false,
        default: 'products_form'
    },
    popupInfo: {
        type: String,
        required: false,
        default: 'Форма в списке товаров'
    },
})

const isTurnstileNotPressed = ref(false)

const rules = computed(() => {
    return {
        ...baseRules,
        ...fileRules
    }
})

const clearForm = () => {
    formData.name = ''
    formData.phone = ''
    formData.privacy = false
    formData.files = null
    v$.value.$reset()
}

function addFileToForm($event) {
    formData.files = $event
}

const v$ = useVuelidate(rules, formData)
const submitForm = () => {
    if (turnstile.getResponse()) {
        isTurnstileNotPressed.value = false
    } else {
        isTurnstileNotPressed.value = true
    }
    v$.value.$validate()
    loadGeo()
    setTimeout(() => {
        if (v$.value.$errors.length < 1) {

            let dataForm = new FormData()
            if (formData.files !== null) {
                let fileToUpload = formData.files
                let uploadKeys = Object.keys(fileToUpload)

                for (let i = 0; i < uploadKeys.length; i++) {
                    let key = uploadKeys[i]
                    let value = fileToUpload[uploadKeys[i]]

                    dataForm.append('files[' + key + ']', value)
                }
            }

            let formKeys = Object.keys(formData)
            for (let i = 0; i < formKeys.length; i++) {
                let key = formKeys[i] + ''
                let value = formData[formKeys[i]]

                if (value) {
                    dataForm.append(key, value)
                }
            }

            if (turnstile.getResponse()) {
                isTurnstileNotPressed.value = false

                dataForm.append('email', 'nomail@gmail.com')
                appendDataForm(props, dataForm)

                fetch(`${config.public.api_url_form}/product_form_mail`, {
                    method: 'POST',
                    body: dataForm
                }).then((req) => {
                    clearForm()
                    notify({
                        type: "success",
                        title: "Заявка отправлена!",
                    })
                    ym(config.public.metrica_id, 'reachGoal', 'order_cat')
                    turnstile.reset()
                }).catch(error => {

                })
            } else {
                isTurnstileNotPressed.value = true
            }
        }
    }, 800)
}
</script>

<template>
    <div class="callback-form__wrap pt-14 pb-12 pl-4 pr-4">
        <div class="callback-form bg-color-gray200 border-radius-20 p-20">
            <span class="callback-form__title title-h5 mob-title-h4">Оформить заявку</span>
            <!-- <p class="callback-form__subtitle text-s mob-text-m color-gray700 mt-8 mob-mt-12">Изготовление фиксаторов для арматуры. Оптовая цена на фиксаторы, <br> поставки фиксаторов для арматуры по всей России!</p> -->
            <form @submit.prevent="submitForm">
                <div class="callback-form__item">
                    <UiInputField
                        v-model="formData.name"
                        label="Имя"
                        type="text"
                        name="product-callback-name"
                        placeholder="Имя"
                        id="product-callback-name"
                        :class="{
                            'input-error': v$.name.$error
                        }"
                    />
                </div>
                <div class="callback-form__item">
                    <uiInputField
                        v-model="formData.phone"
                        label="Телефон"
                        type="tel"
                        name="product-callback-phone"
                        placeholder="Телефон"
                        id="product-callback-phone"
                        :class="{
                            'input-error': v$.phone.$error
                        }"
                    />
                </div>
                <div class="callback-form__item">
                    <uiUploadField
                        name="product-callback-file"
                        id="product-callback-file"
                        @file-upload="addFileToForm($event)"
                    />
                </div>
                <div class="callback-form__item">
                    <button
                        type="submit"
                        class="button-l"
                    >
                        Отправить заявку
                    </button>
                </div>
            </form>
            <div class="callback-form__privacy d-flex f-wrap j-center mt-16">
                <div class="privacy-wrap d-flex j-start flex-1">
                    <div
                        class="custom-checkbox__wrap"
                        :class="{
                            'checkbox-error': v$.privacy.$error
                        }"
                    >
                        <input
                            v-model="formData.privacy"
                            type="checkbox"
                            name="product-callback-privacy"
                            id="product-callback-privacy"
                            class="custom-checkbox"
                        >
                        <label for="product-callback-privacy">
                            <p class="text-s mob-text-m color-gray700 text-center mob-text-left cup ml-6 mt-2">Отправляя форму я согласен с 
                                <NuxtLink to="/privacy-policy/" class="color-primary color-hover-gray900">политикой конфиденциальности</NuxtLink>
                            </p>
                        </label>
                    </div>
                </div>
                
                <!-- <div class="turnstile-wrap flex-1">
                    <NuxtTurnstile 
                        v-model="token"
                        :options="{
                            theme: 'light',
                        }"
                    />
                </div> -->
                <span :class="['turnstile-warn text-s color-error3 text-right w-100', { 'active': isTurnstileNotPressed }]">Подтвердите, что вы человек а не робот</span>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
.turnstile {
    &-wrap {
        iframe {
            width: 100% !important;
        }
    }
    &-warn {
        display: none;
        &.active {
            display: block;
        }
    }
}
</style>