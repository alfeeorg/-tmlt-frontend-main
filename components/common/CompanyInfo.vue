<script setup>
const props = defineProps({
    formData: Object,
    validate: Object
})

const emits = defineEmits(['updateCompanyInfo', 'updateBankInfo'])

// Для полей о компании
const companyValue = ref()
const companySelected = ref(false)
const setCompanyValue = (companyData) => {
    companyValue.value = companyData
}
const updateCompanySelected = (status) => {
    companySelected.value = status
}

// Код для передачи значений полей о компании в родительский компонент
const updateCompanyInfo = (companyData) => {
    emits('updateCompanyInfo', companyData)
}


// Для полей банка
const bankValue = ref()
const bankSelected = ref(false)
const setBankValue = (bankData) => {
    bankValue.value = bankData
}
const updateBankSelected = (status) => {
    bankSelected.value = status
}

// Код для передачи значений полей о компании в родительский компонент
const updateBankInfo = (bankData) => {
    emits('updateBankInfo', bankData)
}
</script>

<template>                            
    <div class="w-100">
        <uiCompanyField 
            v-model="formData.checkoutCompany"
            @setCompanyValue="setCompanyValue"
            @updateCompanySelected="updateCompanySelected"
            @updateCompanyInfo="updateCompanyInfo"
            label="Название, ИНН или ОГРН компании или ИП" 
            type="text" 
            name="checkout-company"
            placeholder="Название, ИНН или ОГРН компании или ИП"
            id="checkout-company"
            :class="{
                'input-error' : validate.checkoutCompany.$error
            }"
        />
    </div>
    <div :class="[ 'company-field flex-1', { 'active': companySelected }]">
        <uiInputField 
            v-model="formData.checkoutCompanyINN" 
            label="ИНН" 
            type="number" 
            name="checkout-inn"
            placeholder="ИНН"
            id="checkout-inn"
            :disabled="!companySelected"
            :class="{
                'input-error' : validate.checkoutCompanyINN.$error
            }"
        />
    </div>
    <div :class="[ 'company-field flex-1', { 'active': companySelected }]">
        <uiInputField 
            v-model="formData.checkoutCompanyKPP" 
            label="КПП" 
            type="number" 
            name="checkout-kpp"
            placeholder="КПП"
            id="checkout-kpp"
            :disabled="!companySelected"
            :class="{
                'input-error' : validate.checkoutCompanyKPP.$error
            }"
        />
    </div>
    <div :class="[ 'company-field flex-1', { 'active': companySelected }]">
        <uiInputField 
            v-model="formData.checkoutCompanyOGRN" 
            label="ОГРН" 
            type="number" 
            name="checkout-ogrn"
            placeholder="ОГРН"
            id="checkout-ogrn"
            :disabled="!companySelected"
            :class="{
                'input-error' : validate.checkoutCompanyOGRN.$error
            }"
        />
    </div>
    <div :class="[ 'company-field w-100', { 'active': companySelected }]">
        <uiInputField 
            v-model="formData.checkoutCompanyAddress" 
            label="Юр. адрес" 
            type="text" 
            name="checkout-address"
            placeholder="Юр. адрес"
            id="checkout-address"
            :disabled="!companySelected"
            :class="{
                'input-error' : validate.checkoutCompanyAddress.$error
            }"
        /> 
    </div>

    <div class="w-100">
        <uiBankField 
            v-model="formData.checkoutBank" 
            @setBankValue="setBankValue"
            @updateBankSelected="updateBankSelected"
            @updateBankInfo="updateBankInfo"
            label="Название, БИК или ИНН банка" 
            type="text" 
            name="checkout-bank"
            placeholder="Название, БИК или ИНН банка"
            id="checkout-bank"
            :class="{
                'input-error' : validate.checkoutBank.$error
            }"
        />
    </div>
    <div :class="[ 'bank-field flex-1', { 'active': bankSelected }]">
        <uiInputField 
            v-model="formData.checkoutBankBIC" 
            label="БИК" 
            type="number" 
            name="checkout-bank-bic"
            placeholder="БИК"
            id="checkout-bank-bic"
            :disabled="false"
            :class="{
                'input-error' : validate.checkoutBankBIC.$error
            }"
        />
    </div>
    <div :class="[ 'bank-field flex-1', { 'active': bankSelected }]">
        <uiInputField 
            v-model="formData.checkoutBankCorrespondentAccount" 
            label="Корреспондентский счет" 
            type="number" 
            name="checkout-сorrespondent-account"
            placeholder="Корреспондентский счет"
            id="checkout-сorrespondent-account"
            :disabled="false"
            :class="{
                'input-error' : validate.checkoutBankCorrespondentAccount.$error
            }"
        />
    </div>
    <div :class="[ 'bank-field flex-1', { 'active': bankSelected }]">
        <uiInputField 
            v-model="formData.checkoutBankPaymentAccount" 
            label="Расчетный счет" 
            type="number" 
            name="checkout-bank-payment-account"
            placeholder="Расчетный счет"
            id="checkout-bank-payment-account"
            :disabled="false"
            :class="{
                'input-error' : validate.checkoutBankPaymentAccount.$error
            }"
        />
    </div>
</template>

<style lang="scss" scoped>
.company,
.bank {
    &-field {
        display: none;
        &.active {
            display: flex;
        }
    }
}
</style>