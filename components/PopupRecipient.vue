<template>
    <button
        @click="openModal()"
        :class="buttonClass"
    >
        Получатель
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
                        <span class="title-h4">Получатель</span>
                        <form @submit.prevent="submitForm">
                            <div class="popup-content__fields d-flex f-column gap-16 mt-24">
                                <UiInputField
                                    v-model="formData.checkoutFIO"
                                    label="Имя, фамилия и отчество"
                                    type="text"
                                    name="checkout-fio"
                                    placeholder="Имя, фамилия и отчество"
                                    id="checkout-fio"
                                    :class="{
                                        'input-error': v$.checkoutFIO.$error
                                    }"
                                />
                                <uiInputField
                                    v-model="formData.checkoutPhone"
                                    label="Телефон"
                                    type="tel"
                                    name="checkout-phone"
                                    placeholder="Телефон"
                                    id="checkout-phone"
                                    :class="{
                                        'input-error': v$.checkoutPhone.$error
                                    }"
                                />
                                <uiInputField
                                    v-model="formData.checkoutEmail"
                                    label="Почта"
                                    type="email"
                                    name="checkout-email"
                                    placeholder="Почта"
                                    id="checkout-email"
                                    :class="{
                                        'input-error': v$.checkoutEmail.$error
                                    }"
                                />
                                <button
                                    type="submit"
                                    class="button-l bg-color-hover-primary-secondary color-hover-primary w-100"
                                >
                                    Сохранить
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/checkoutFormData'
import { baseRules, companyRules, bankRules } from '/forms/rules/checkoutValidationRules' 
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
    buttonClass: {
        type: String,
        required: false,
        default: 'button-s bg-color-gray500 color-gray900 bg-color-hover-primary-secondary color-hover-primary anim-fast tabS-d-none'
    }
})

const rules = computed(() => {
    return {
        ...baseRules,
        ...companyRules,
        ...bankRules
    }
})

const v$ = useVuelidate(rules, formData)
const submitForm = () => {
    v$.value.$validate()
    if (v$.value.$errors.length < 1) {

    }
}
</script>
  
<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';
.popup {
    padding: 24px;
}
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
            max-width: 486px;
        }
    }
}
</style>