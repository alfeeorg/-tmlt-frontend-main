<script setup>
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/userdataFormData'
import { baseRules } from '/forms/rules/userdataValidationRules'

// Валидация формы и отправка
const rules = computed(() => {
    return baseRules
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
    <div class="account-content__tabs_item account-content__tabs_userdata">
        <h3 class="title-h4 mb-20">Личные данные</h3>
        <div class="account-tabs__data">
            <div class="account-userdata">
                <form 
                    @submit.prevent="submitForm" 
                    class="d-flex f-column gap-20"
                >

                    <div class="account-userdata__item d-flex f-wrap bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 gap-12 p-24">
                        <span class="account-userdata__title title-h4 w-100 mb-12">Получатель</span>
                        <div class="account-userdata__item_receiver d-flex f-row gap-12 w-100">
                            <div class="d-flex w-100 flex-1">
                                <UiInputField
                                    v-model="formData.userdataFIO"
                                    label="Имя, фамилия и отчество" 
                                    type="text" 
                                    name="userdata-fio" 
                                    placeholder="Имя, фамилия и отчество" 
                                    id="userdata-fio"
                                    :class="{
                                        'input-error' :v$.userdataFIO.$error
                                    }" 
                                    
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInputField  
                                    v-model="formData.userdataPhone" 
                                    label="Телефон" 
                                    type="tel" 
                                    name="userdata-phone" 
                                    placeholder="Телефон" 
                                    id="userdata-phone"
                                    :class="{
                                        'input-error' :v$.userdataPhone.$error
                                    }" 
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInputField 
                                    v-model="formData.userdataEmail" 
                                    label="Почта" 
                                    type="email" 
                                    name="userdata-email" 
                                    placeholder="Почта" 
                                    id="userdata-email"
                                    :class="{
                                        'input-error' :v$.userdataEmail.$error
                                    }"
                                />
                            </div>
                        </div>
                    </div>

                    <div class="account-userdata__item account-userdata__item_address d-flex f-wrap bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 gap-12 p-24">
                        <span class="account-userdata__title title-h4 w-100 mb-12">Юридическое лицо</span>
                        <div class="account-userdata__item_legal d-flex f-row f-wrap gap-12 w-100">
                            <div class="d-flex w-100 flex-1">
                                <uiInnField 
                                    v-model="formData.userdataCompany" 
                                    label="Название, ИНН или ОГРН компании или ИП" 
                                    type="text" 
                                    name="userdata-company"
                                    placeholder="Название, ИНН или ОГРН компании или ИП"
                                    id="userdata-inn"
                                    :class="{
                                        'input-error' : v$.userdataCompany.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInnField 
                                    v-model="formData.userdataLegalAddress" 
                                    label="Юридический адрес" 
                                    type="text" 
                                    name="userdata-legal-address"
                                    placeholder="Юридический адрес"
                                    id="userdata-legal-address"
                                    :class="{
                                        'input-error' : v$.userdataLegalAddress.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInnField 
                                    v-model="formData.userdataINN" 
                                    label="ИНН" 
                                    type="number" 
                                    name="userdata-inn"
                                    placeholder="ИНН"
                                    id="userdata-inn"
                                    :class="{
                                        'input-error' : v$.userdataINN.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInnField 
                                    v-model="formData.userdataKPP" 
                                    label="КПП" 
                                    type="number" 
                                    name="userdata-kpp"
                                    placeholder="КПП"
                                    id="userdata-kpp"
                                    :class="{
                                        'input-error' : v$.userdataKPP.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInnField 
                                    v-model="formData.userdataOGRN" 
                                    label="ОГРН" 
                                    type="number" 
                                    name="userdata-ogrn"
                                    placeholder="ОГРН"
                                    id="userdata-ogrn"
                                    :class="{
                                        'input-error' : v$.userdataOGRN.$error
                                    }"
                                />
                            </div>
                        </div>
                    </div>


                    <div class="account-userdata__item account-userdata__item_bank d-flex f-wrap bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 gap-12 p-24">
                        <span class="account-userdata__title title-h4 w-100 mb-12">Банк</span>
                        <div class="account-userdata__item_bank d-flex f-row gap-12 w-100">
                            <div class="d-flex w-100 flex-1">
                                <uiInputField 
                                    v-model="formData.userdataBank" 
                                    label="Название, БИК или ИНН" 
                                    type="text" 
                                    name="userdata-bank"
                                    placeholder="Название, БИК или ИНН"
                                    id="userdata-bank"
                                    :class="{
                                        'input-error' : v$.userdataBank.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInputField 
                                    v-model="formData.userdataBIK" 
                                    label="БИК" 
                                    type="number" 
                                    name="userdata-bik"
                                    placeholder="БИК"
                                    id="userdata-bik"
                                    :class="{
                                        'input-error' : v$.userdataBIK.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInputField 
                                    v-model="formData.userdataCOR" 
                                    label="Корсчёт" 
                                    type="number" 
                                    name="userdata-cor"
                                    placeholder="Корсчёт"
                                    id="userdata-cor"
                                    :class="{
                                        'input-error' : v$.userdataCOR.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex w-100 flex-1">
                                <uiInputField 
                                    v-model="formData.userdataPaymentAccount" 
                                    label="Расчетный счет" 
                                    type="number" 
                                    name="userdata-payment-account"
                                    placeholder="Расчетный счет"
                                    id="userdata-payment-account"
                                    :class="{
                                        'input-error' : v$.userdataPaymentAccount.$error
                                    }"
                                />
                            </div>
                        </div>
                    </div>

                    <div class="account-userdata__item account-userdata__item_address d-flex f-wrap bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 gap-12 p-24">
                        <span class="account-userdata__title title-h4 w-100 mb-12">Данные для доставки</span>
                        <div class="d-flex w-100 flex-1">
                            <UiAddressField
                                v-model="formData.userdataDeliveryAddress"
                                label="Адрес" 
                                type="text" 
                                name="userdata-address" 
                                placeholder="Адрес" 
                                id="userdata-address"
                                :class="{
                                    'input-error' :v$.userdataDeliveryAddress.$error
                                }"
                            />
                        </div>
                    </div>

                    <div class="account-userdata__item account-userdata__item_contacts d-flex f-wrap bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 gap-12 p-24">
                        <span class="account-userdata__title title-h4 w-100 mb-12">Контакты на объекте</span>
                        <div class="d-flex w-100 flex-1">
                            <UiInputField
                                v-model="formData.userdataObjectFIO"
                                label="Имя, фамилия и отчество" 
                                type="text" 
                                name="userdata-fio-object" 
                                placeholder="Имя, фамилия и отчество" 
                                id="userdata-fio-object"
                                :class="{
                                    'input-error' :v$.userdataObjectFIO.$error
                                }"
                            />
                        </div>
                        <div class="d-flex w-100 flex-1">
                            <UiInputField
                                v-model="formData.userdataObjectPost"
                                label="Должность" 
                                type="text" 
                                name="userdata-post-object" 
                                placeholder="Должность" 
                                id="userdata-post-object"
                                :class="{
                                    'input-error' :v$.userdataObjectPost.$error
                                }"
                            />
                        </div>
                        <div class="d-flex w-100 flex-1">
                            <uiInputField  
                                v-model="formData.userdataObjectPhone" 
                                label="Телефон" 
                                type="tel" 
                                name="userdata-phone-object" 
                                placeholder="Телефон" 
                                id="userdata-phone-object"
                                :class="{
                                    'input-error' :v$.userdataObjectPhone.$error
                                }" 
                            />
                        </div>
                    </div>
                    
                    <div class="account-userdata__save d-flex f-row j-start">
                        <button type="submit" class="button-m">Сохранить</button>
                    </div>

                </form>
            </div>
        </div>
    </div>
</template>