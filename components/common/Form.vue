<template>
    <section :class="`common-form__wrap ${wrapperClasses}`">
        <div class="container">
            <div :class="`common-form tabS-p-0 tabS-pt-60 mob-pt-12 ${formClasses}`">
                <div :class="`common-form__block button-border-1 mob-button-border-none border-color-gray500 border-radius-30 mob-border-radius-24 pt-42 pb-32 pl-40 pr-40 mob-p-24 ${blockClasses}`">
                    <div class="common-form__title d-flex mob-f-column a-center mob-a-start gap-6 mob-gap-0">
                        <span class="title-h3 mob-title-h4">Заказать доставку в</span>
                        <div class="select-city">
                            <commonSelectCityForm />
                        </div>
                    </div>
                    <p class="text-m mob-text-m color-gray700 mt-14 mob-mt-12">Если у вас есть вопросы о формате или вы не знаете, что выбрать, оставьте <br> свой номер — мы позвоним, чтобы ответить на все ваши вопросы.</p>
                    <form @submit.prevent="submitForm">
                        <div class="common-form__item w-100">
                            <UiInputField
                                v-model="formData.name"
                                label="Имя"
                                type="text"
                                name="common-name"
                                placeholder="Имя"
                                id="common-form-name"
                                :class="{
                                    'input-error': v$.name.$error
                                }"
                            />
                        </div>
                        <div class="common-form__item w-100">
                            <uiInputField
                                v-model="formData.email"
                                label="Почта"
                                type="email"
                                name="common-email"
                                placeholder="Почта"
                                id="common-form-email"
                                :class="{
                                    'input-error': v$.email.$error
                                }"
                            />
                        </div>
                        <div class="common-form__item w-100">
                            <uiInputField
                                v-model="formData.phone"
                                label="Телефон"
                                type="tel"
                                name="common-phone"
                                placeholder="Телефон"
                                id="common-form-phone"
                                :class="{
                                    'input-error': v$.phone.$error
                                }"
                            />
                        </div>
                        <div class="common-form__item">
                            <!-- <NuxtTurnstile v-model="token" /> -->
                            <button
                                type="submit"
                                class="button-l w-100"
                            >
                                Оставить заявку
                            </button>
                        </div>
                    </form>
                    <hr class="bg-color-gray500 button-border-none h-1px w-100 m-0">
                    <div class="privacy-wrap d-flex j-center">
                        <div
                            class="custom-checkbox__wrap mt-32 mob-mt-24"
                            :class="{
                                'checkbox-error': v$.privacy.$error
                            }"
                        >
                            <input
                                v-model="formData.privacy"
                                type="checkbox"
                                name="common-privacy"
                                id="common-privacy"
                                class="custom-checkbox"
                            >
                            <label for="common-privacy">
                                <p class="text-m color-gray700 text-center mob-text-left cup ml-6 mt-2">Отправляя форму я согласен с 
                                    <NuxtLink to="/privacy-policy/" class="color-primary color-hover-gray900">политикой конфиденциальности</NuxtLink>
                                </p>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/commonFormData'
import { baseRules, emailRules } from '/forms/rules/formsValidationRules'
const { notify } = useNotification()
const config = useRuntimeConfig()

const props = defineProps({
    wrapperClasses: {
        type: String,
        require: true,
        default: ''
    },
    formClasses: {
        type: String,
        require: true,
        default: 'p-40'
    },
    blockClasses: {
        type: String,
        require: true,
        default: 'bg-color-gray200'
    },
    popupType: {
        type: String,
        required: false,
        default: 'order_delivery'
    },
    popupInfo: {
        type: String,
        required: false,
        default: 'Заказать доставку'
    },
})

const rules = computed(() => {
    return {
        ...baseRules,
        ...emailRules
    }
})

const clearForm = () => {
    formData.name = ''
    formData.phone = ''
    formData.email = ''
    formData.privacy = false
    v$.value.$reset()
}

const v$ = useVuelidate(rules, formData)
const submitForm = () => {
    loadGeo()
    setTimeout(() => {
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
            appendDataForm(props, dataForm)
            fetch(`${config.public.api_url_form}/delivery_mail`, {
                method: 'POST',
                body: dataForm
            }).then((req) => {
                clearForm()
                notify({
                    type: "success",
                    title: "Заявка отправлена!",
                })
                ym(config.public.metrica_id, 'reachGoal', 'order_dost')
            }).catch(error => {

            })
        }
    }, 800)
}
</script>