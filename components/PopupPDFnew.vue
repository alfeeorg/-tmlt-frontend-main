<template>
    <button
        @click="openModal(), loadGeo()"
        class="products-pdf__download button-s bg-color-primary-secondary color-primary bg-color-hover-primary color-hover-gray200 anim-fast pt-8 pb-8 pl-18 pr-18 mob-text-s mob-pl-12 mob-pr-12"
    >
        {{ 'Скачать PDF-прайс на ' + category.menu_title.toLowerCase() }}
    </button>
    <span class="products-pdf__date text-s color-gray700">от {{ currentDate() }}</span>

    <Teleport to="body">
        <div
            v-if="isOpenPopup"
            @click="closeModal()"
            class="modal"
            :class="{ open: toggleOpenClass }"
        >
            <div
                class="modal-form__wrap"
                @click.stop
            >
                <div
                    class="popup-pdf__wrap popup bg-color-gray200"
                    id="pdf"
                >
                    <button
                        class="is-close"
                        @click="closeModal()"
                    >
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--cross-32"></use>
                        </svg>
                    </button>
                    <div class="popup-pdf__content popup-content">
                        <form @submit.prevent="submitCode">

                            <div :class="['pdf-step__one', { 'step-hidden': !pdfStepOne }]">
                                <span class="title-h3 flex-1 w-100">{{ 'Скачать PDF на ' + category.menu_title.toLowerCase() }}</span>
                                <div class="popup-pdf__fields popup-content__fields d-flex f-column gap-16 mt-24">
                                    <uiInputField
                                        v-model="formData.email"
                                        label="Почта"
                                        type="email"
                                        name="pdf-email"
                                        placeholder="Почта"
                                        id="pdf-email"
                                        :class="{
                                            'input-error': v$.email.$error
                                        }"
                                    />
                                    <uiInputField
                                        v-model="formData.phone"
                                        label="Телефон"
                                        type="tel"
                                        name="pdf-phone"
                                        placeholder="Телефон"
                                        id="pdf-phone"
                                        :class="{
                                            'input-error': v$.phone.$error
                                        }"
                                    />
                                    <button
                                        type="submit"
                                        class="button-l bg-color-hover-primary-secondary color-hover-primary w-100"
                                    >Отправить код</button>
                                </div>
                                <div class="privacy-wrap d-flex j-center">
                                    <div
                                        class="custom-checkbox__wrap mt-20"
                                        :class="{
                                            'checkbox-error': v$.privacy.$error
                                        }"
                                    >
                                        <input
                                            v-model="formData.privacy"
                                            type="checkbox"
                                            name="pdf-privacy"
                                            id="pdf-privacy"
                                            class="custom-checkbox"
                                        >
                                        <label for="pdf-privacy">
                                            <p class="text-s color-gray700 text-center cup ml-6 mt-2">Отправляя форму я согласен с <NuxtLink
                                                    to="/privacy-policy/"
                                                    class="color-primary color-hover-gray900"
                                                    target="_blank"
                                                >политикой конфиденциальности</NuxtLink>
                                            </p>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div :class="['pdf-step__two', { 'step-visible': pdfStepTwo }]">
                                <div class="popup-pdf__confirm_wrap d-flex f-column gap-24">
                                    <span class="title-h3 flex-1 w-100">Введите последние 4 цифры номера телефона c которого вам позвонят</span>
                                    <div class="popup-pdf__confirm_wrap popup-confirm phone-pincode">
                                        <uiConfirmField :correctPin="correctPin" />
                                    </div>
                                    <button
                                        type="submit"
                                        class="button-l bg-color-hover-primary-secondary color-hover-primary w-100"
                                        disabled
                                    >Скачать PDF каталог</button>
                                </div>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
// import GreenSMS from 'greensms'
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/pdfFormData'
import { emailRules, phoneRules, privacyRules } from '/forms/rules/formsValidationRules'
const { notify } = useNotification()
const config = useRuntimeConfig()

const isOpenPopup = ref(false)
const toggleOpenClass = ref(false)
function openModal() {
    isOpenPopup.value = true
    setTimeout(() => {
        toggleOpenClass.value = true
    }, 100)
}
function closeModal() {
    toggleOpenClass.value = false
    setTimeout(() => {
        isOpenPopup.value = false
    }, 300)
}

const props = defineProps({
    category: {
        type: Object,
        required: true
    },
    popupType: {
        type: String,
        required: false,
        default: 'pdf_download'
    },
    popupInfo: {
        type: String,
        required: false,
        default: 'Запрос PDF'
    },
})

// Шаги запроса PDF
const pdfStepOne = ref(true),
    pdfStepTwo = ref(false)


//  Код подтверждения и запрос кода
// const greensms = new GreenSMS({ user: process.env.GREENSMS_USER, pass: process.env.GREENSMS_PASS })

const correctPin = ref('')
const statusPin = ref('')
const errorPin = ref(false)

const getConfirmCode = () => {
    const { data, error } = useFetch(`/api/flashcall`, {
        method: 'POST',
        body: {
            phone: formData.phone.replace(/\D/g, '')
        }
    })

    if (data.value.request_status === 'Accepted') {
        correctPin.value = data.code
        statusPin.value = 'Accepted'
        errorPin.value = false
        notify({
            title: 'Ждите звонка с кодом!',
            type: 'success',
        })
    } else {
        if (data.value.error.code === 8) {
            notify({
                title: 'Слишком много попыток, попробуйте позже!',
                type: 'error',
            })
            errorPin.value = true
            statusPin.value = 'Error'
        } else  {
            notify({
                title: 'Произошла ошибка, попробуйте позже!',
                type: 'error',
            })
            errorPin.value = true
            statusPin.value = 'Error'
        }
    }
}

// Валидация и отправка формы
const rules = computed(() => {
    return {
        ...emailRules,
        ...phoneRules,
        ...privacyRules
    }
})

const clearForm = () => {
    formData.phone = ''
    formData.email = ''
    formData.privacy = false
    v$.value.$reset()
}

const v$ = useVuelidate(rules, formData)

const submitCode = () => {
    getConfirmCode()
    v$.value.$validate()
    if (v$.value.$errors.length < 1 && statusPin.value === 'Accepted') {
        pdfStepOne.value = false
        pdfStepTwo.value = true
    } else {

    }
}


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
        dataForm.append('category_id', props.category.id)
        dataForm.append('name', 'noname')
        appendDataForm(props, dataForm)
        fetch(`${config.public.api_url_form}/pdf_mail`, {
            method: 'POST',
            body: dataForm
        }).then((req) => {
            clearForm()
            notify({
                type: "success",
                title: "Заявка отправлена!",
            })
            ym(config.public.metrica_id, 'reachGoal', 'pdf_download')
            closeModal()
        }).then((response) => {

        }).catch(error => {

        })
    }
}
</script>
  
<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.modal {
    opacity: 0;
    visibility: hidden;
    position: fixed;
    display: flex;
    align-items: center;
    justify-content: center;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    z-index: 300;
    background: rgba(0, 0, 0, 0.8);
    transition: $animation-fast;

    &.open {
        opacity: 1;
        visibility: visible;
        transition: $animation-fast;
    }

    &-form {
        &__wrap {
            width: 100%;
            max-width: 532px;
        }
    }
}

.pdf-step__two,
.step-hidden {
    height: 0;
    opacity: 0;
    visibility: hidden;
    z-index: -1;
    transition: $animation-fast;
}

.step-visible {
    height: auto;
    opacity: 1;
    visibility: visible;
    z-index: 100;
    transition: $animation-fast;
}
</style>