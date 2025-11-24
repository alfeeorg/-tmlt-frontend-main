<template>
    <button
        @click="openModal(), loadGeo()"
        :class="buttonClass"
    >
        {{ buttonText }}
    </button>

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
                    class="popup-callback__wrap popup bg-color-gray200"
                    id="callback"
                >
                    <button
                        class="is-close"
                        @click="closeModal()"
                    >
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--cross-32"></use>
                        </svg>
                    </button>
                    <div class="popup-callback__content popup-content">
                        <span class="title-h3">{{ popupTitle }}</span>
                        <form @submit.prevent="submitForm">
                            <div class="popup-content__fields d-flex f-column gap-16 mt-24">
                                <UiInputField
                                    v-model="formData.name"
                                    label="Имя"
                                    type="text"
                                    name="callback-name"
                                    placeholder="Имя"
                                    id="callback-name"
                                    :class="{
                                        'input-error': v$.name.$error
                                    }"
                                />
                                <uiInputField
                                    v-model="formData.phone"
                                    label="Телефон"
                                    type="tel"
                                    name="callback-phone"
                                    placeholder="Телефон"
                                    id="callback-phone"
                                    :class="{
                                        'input-error': v$.phone.$error
                                    }"
                                />
                                <uiInputField
                                    v-model="formData.email"
                                    label="Почта"
                                    type="email"
                                    name="callback-email"
                                    placeholder="Почта"
                                    id="callback-email"
                                    :class="{
                                        'input-error': v$.email.$error
                                    }"
                                />
                                <uiUploadField
                                    name="callback-file"
                                    id="callback-file"
                                    @file-upload="addFileToForm($event)"
                                />
                                <NuxtTurnstile 
                                    v-model="token"
                                    :options="{
                                        theme: 'light',
                                    }"
                                />
                                <span :class="['turnstile-warn text-s color-error3 text-center', { 'active': isTurnstileNotPressed }]">Подтвердите, что вы человек а не робот</span>
                                <button
                                    type="submit"
                                    class="button-l bg-color-hover-primary-secondary color-hover-primary w-100"
                                >
                                    Отправить заявку
                                </button>
                            </div>
                        </form>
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
                                    name="callback-privacy"
                                    id="callback-privacy"
                                    class="custom-checkbox"
                                >
                                <label for="callback-privacy">
                                    <p class="text-s color-gray700 text-center cup ml-6 mt-2">
                                        Отправляя форму я согласен с 
                                        <NuxtLink
                                            to="/privacy-policy/"
                                            class="color-primary color-hover-gray900"
                                            target="_blank"
                                        >
                                            политикой конфиденциальности
                                        </NuxtLink>
                                    </p>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/callbackFormData'
import { baseRules, emailRules, fileRules } from '/forms/rules/formsValidationRules'
const { notify } = useNotification()
const config = useRuntimeConfig()

const isTurnstileNotPressed = ref(false)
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
    popupTitle: {
        type: String,
        required: false,
        default: 'Оставить заявку на снабжение'
    },
    popupType: {
        type: String,
        required: false,
        default: 'callback' // or from-factory
    },
    popupInfo: {
        type: String,
        required: false,
        default: 'Заявка на снабжение'
    },
    buttonText: {
        type: String,
        required: false,
        default: 'Оставить заявку'
    },
    buttonClass: {
        type: String,
        required: false,
        default: 'button-s bg-color-gray500 color-gray900 bg-color-hover-primary-secondary color-hover-primary anim-fast tabS-d-none'
    }
})

const rules = computed(() => {
    return {
        ...baseRules,
        ...emailRules,
        ...fileRules
    }
})

const clearForm = () => {
    formData.name = ''
    formData.phone = ''
    formData.email = ''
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

        if (turnstile.getResponse()) {
            isTurnstileNotPressed.value = false

            appendDataForm(props, dataForm)
            
            fetch(`${config.public.api_url_form}/factory_mail`, {
                method: 'POST',
                body: dataForm
            }).then((req) => {
                clearForm()
                notify({
                    type: "success",
                    title: "Заявка отправлена!",
                })
                if (props.popupType === 'callback') {
                    ym(config.public.metrica_id, 'reachGoal', 'head_order')
                } else if (props.popupType === 'from-factory') {
                    ym(config.public.metrica_id, 'reachGoal', 'order_zavod')
                } else if (props.popupType === 'order-one-click') {
                    ym(config.public.metrica_id, 'reachGoal', 'order_one_click')
                }
                closeModal()
            }).then((response) => {

            }).catch(error => {

            })
        } else {
            isTurnstileNotPressed.value = true
        }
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
.turnstile {
    &-warn {
        display: none;
        &.active {
            display: block;
        }
    }
}
</style>