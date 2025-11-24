<script setup>
import { useCartStore } from '/stores/cart'
import { useOrderStore } from '/stores/order'
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/checkoutFormData'
import { baseRules, companyRules, deliveryRules, pickupRules } from '/forms/rules/checkoutValidationRules'

const cartStore = useCartStore(),
      orderStore = useOrderStore()

const config = useRuntimeConfig()

definePageMeta({
    layout: "minimal",
})
useHead({
    htmlAttrs: { 'data-checkout-page': true },
    title: 'Оформление доставки заказа',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Оформление доставки заказа' },
        { name: 'description', content: 'Оформление доставки заказа' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Оформление доставки заказа',
        },
    ],
})

    
// Табы доставки
// const activeTab = ref('deliveryAddress')
// const tabs = [
//     { id: 'deliveryAddress', name: 'Доставка по адресу', type: 'Доставка' },
//     { id: 'deliveryPickup', name: 'Самовывоз', type: 'Самовывоз' },
// ]
// const changeTab = (tabId) => {
//     activeTab.value = tabId
// }
// const activeTabType = computed(() => {
//     const activeTabInfo = tabs.find(tab => tab.id === activeTab.value)
//     return activeTabInfo ? activeTabInfo.type : ''
// })

// // Чекбокс для юр.лиц
// const isLegalPerson = ref(false)
// const toggleLegalPerson = () => {
//     isLegalPerson.value = !isLegalPerson.value
// }


// Переменные
// Общий вес с ценой, список товаров (для отправки в админку)
const totalWeight = cartStore.totalItemsWeight(),
      totalPrice = cartStore.totalItemsPrice().toFixed(2)

let productsList = ref([])
cartStore.productsCart.forEach(el => {
    let productID = el.id
    let productQuantity = el.quantity
    productsList.value.push({ id: productID, count: productQuantity })
})

// Валидация формы и отправка
const rules = computed(() => {
    // const selectedRules = activeTab.value === 'deliveryAddress' ? deliveryRules : pickupRules
    // const finalRules = isLegalPerson.value ? { ...baseRules, ...selectedRules, ...innRules } : { ...baseRules, ...selectedRules }
    const finalRules =  { ...baseRules, ...companyRules, ...pickupRules, ...deliveryRules }
    return finalRules
})
const v$ = useVuelidate(rules, formData)

// Функция для очистки формы
const clearForm = () => {
    for (const key in formData) {
        if (formData.hasOwnProperty(key)) {
            formData[key] = ''
        }
    }
    v$.value.$reset()
}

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

        dataForm.append('deliveryType', activeTabType.value)
        dataForm.append('totalWeight', totalWeight)
        dataForm.append('totalPrice', totalPrice)
        dataForm.append('productsList', JSON.stringify(productsList.value))

        fetch(config.public.api_url_checkout, {
            method: 'POST',
            body: dataForm
        })
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            if (data.status === 200) {
                orderStore.clearOldOrderData()
                orderStore.saveOrderData(formData, activeTabType.value, totalWeight, totalPrice, productsList)
                clearForm()
                cartStore.cartClear()
                return navigateTo('/cart/checkout/thankyou')
            } else {
                
            }
        })
        .catch(error => {
            console.error(error)
        })
    }
}

const productsCount = cartStore.totalItemsCounts()
</script>

<template>
    <section class="back-button__wrap mb-16 mob-mb-12">
        <div class="container">
            <uiBackButton link="/cart">Назад в корзину</uiBackButton>
        </div>
    </section>
    <PageTitle>Оформление доставки заказа</PageTitle>

    <template v-if="productsCount !== 0">
        <section class="checkout-wrap mt-24 tabS-mt-24">
            <div class="container">
                <form 
                    @submit.prevent="submitForm" 
                    class="checkout d-flex tabS-f-column j-sb a-start gap-60 lapS-gap-20 tabS-gap-12"
                >
                    <div class="checkout-form w-100">
                        <div class="checkout-form__item checkout-form__receiver d-flex f-wrap bg-color-gray200 border-radius-24 gap-16 p-16">
                            <span class="checkout-form__title title-h4 w-100">Получатель</span>
                            <div class="w-100">
                                <UiInputField
                                    v-model="formData.checkoutFIO"
                                    label="Имя, фамилия и отчество" 
                                    type="text" 
                                    name="checkout-fio" 
                                    placeholder="Имя, фамилия и отчество" 
                                    id="checkout-fio"
                                    :class="{
                                        'input-error' :v$.checkoutFIO.$error
                                    }" 
                                    
                                />
                            </div>
                            <div class="w-100">
                                <uiInputField  
                                    v-model="formData.checkoutPhone" 
                                    label="Телефон" 
                                    type="tel" 
                                    name="checkout-phone" 
                                    placeholder="Телефон" 
                                    id="checkout-phone"
                                    :class="{
                                        'input-error' :v$.checkoutPhone.$error
                                    }" 
                                />
                            </div>

                            <div class="w-100">
                                <uiInputField 
                                    v-model="formData.checkoutEmail" 
                                    label="Почта" 
                                    type="email" 
                                    name="checkout-email" 
                                    placeholder="Почта" 
                                    id="checkout-email"
                                    :class="{
                                        'input-error' :v$.checkoutEmail.$error
                                    }"
                                />
                            </div>
                            <div 
                                v-if="isLegalPerson"
                                class="checkout-form__item_legal"
                            >
                                <div class="d-flex flex-1">
                                    <uiInputField 
                                        v-model="formData.checkoutINN" 
                                        label="ИНН" 
                                        type="number" 
                                        name="checkout-inn"
                                        placeholder="ИНН"
                                        id="checkout-inn"
                                        :class="{
                                            'input-error' : v$.checkoutINN.$error
                                        }"
                                    />
                                    <uiInnField 
                                        v-model="formData.checkoutINN" 
                                        label="Название, ИНН или ОГРН компании или ИП" 
                                        type="text" 
                                        name="checkout-inn"
                                        placeholder="Название, ИНН или ОГРН компании или ИП"
                                        id="checkout-inn"
                                        :class="{
                                            'input-error' : v$.checkoutINN.$error
                                        }"
                                    />
                                </div>
                                <div class="d-flex flex-1">
                                    <uiInputField 
                                        v-model="formData.checkoutBIK" 
                                        label="БИК" 
                                        type="number" 
                                        name="checkout-bik"
                                        placeholder="БИК"
                                        id="checkout-bik"
                                        :class="{
                                            'input-error' : v$.checkoutBIK.$error
                                        }"
                                    />
                                </div>
                                <div class="w-100">
                                    <uiInputField 
                                        v-model="formData.checkoutPaymentAccount" 
                                        label="Расчетный счет" 
                                        type="number" 
                                        name="checkout-payment-account"
                                        placeholder="Расчетный счет"
                                        id="checkout-payment-account"
                                        :class="{
                                            'input-error' : v$.checkoutPaymentAccount.$error
                                        }"
                                    />
                                </div>
                            </div>
                        </div>

                        <!-- <div class="checkout-form__item checkout-form__delivery d-flex f-column bg-color-gray200 border-radius-24 gap-24 p-16 mt-24">
                            <span class="checkout-form__title title-h4 w-100">Выбор способа получения</span>
                            <popupCity :defaultCity="defaultCity" />
                            <checkoutDelivery />
                        </div> -->

                        <div class="checkout-form__item checkout-form__contacts d-flex f-column bg-color-gray200 border-radius-24 gap-16 p-16 mt-24">
                            <span class="checkout-form__title title-h4 w-100">Данные компании и контактного лица</span>

                            <div class="w-100 mt-4 mb-4">
                                <uiInnField 
                                    v-model="formData.checkoutINN" 
                                    label="Название, ИНН или ОГРН компании или ИП" 
                                    type="text" 
                                    name="checkout-inn"
                                    placeholder="Название, ИНН или ОГРН компании или ИП"
                                    id="checkout-inn"
                                    :class="{
                                        'input-error' : v$.checkoutINN.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex flex-1 mob-flex-none mob-w-100">
                                <UiInputField
                                    v-model="formData.checkoutObjectFIO"
                                    label="Имя, фамилия и отчество" 
                                    type="text" 
                                    name="checkout-fio-object" 
                                    placeholder="Имя, фамилия и отчество" 
                                    id="checkout-fio-object"
                                    :class="{
                                        'input-error' :v$.checkoutObjectFIO.$error
                                    }"
                                />
                            </div>
                            <div class="d-flex flex-1 mob-flex-none mob-w-100">
                                <UiInputField
                                    v-model="formData.checkoutObjectPost"
                                    label="Должность" 
                                    type="text" 
                                    name="checkout-post-object" 
                                    placeholder="Должность" 
                                    id="checkout-post-object"
                                    :class="{
                                        'input-error' :v$.checkoutObjectPost.$error
                                    }"
                                />
                            </div>
                            <div class="w-100">
                                <uiInputField  
                                    v-model="formData.checkoutObjectPhone" 
                                    label="Телефон" 
                                    type="tel" 
                                    name="checkout-phone-object" 
                                    placeholder="Телефон" 
                                    id="checkout-phone-object"
                                    :class="{
                                        'input-error' :v$.checkoutObjectPhone.$error
                                    }" 
                                />
                            </div>
                            <div class="w-100">
                                <uiTextareaField 
                                    v-model="formData.checkoutObjectComment" 
                                    label="Комментарий" 
                                    type="number" 
                                    name="checkout-comment"
                                    placeholder="Комментарий"
                                    id="checkout-comment"
                                    :class="{
                                        'input-error' :v$.checkoutObjectComment.$error
                                    }"
                                />
                            </div>
                        </div>

                    </div>
                    <div class="checkout-totals tabS-p-24">
                        <div class="checkout-totals__price title-h3 d-flex j-sb a-center mb-12">
                            <span class="fw-500">Итого</span>
                            <span class="fw-600">{{ cartStore.totalItemsPrice().toFixed(2) }} ₽</span>
                        </div>
                        <div class="checkout-totals__items d-flex j-sb a-center mb-6 text-s color-gray700">
                            <span>Товары:&nbsp;<span>{{ cartStore.totalItemsCounts() }}</span>&nbsp;•&nbsp;<span>{{ cartStore.totalItemsWeight() }}</span>&nbsp;кг</span>
                            <span>{{ cartStore.totalItemsPrice().toFixed(2) }} ₽</span>
                        </div>
                        
                        <button
                            type="submit"
                            class="button-m p-16 mt-20 w-100 bg-color-hover-primary-secondary color-hover-primary"
                        >
                            Подтвердить заказ
                        </button>
                    </div>
                </form>
            </div>
        </section>
    </template>
    <template v-else>
        <section class="checkout-wrap mt-40 tabS-mt-28">
            <div class="container">
                <div class="d-flex f-column tabS-pl-24 tabS-pr-24">
                    <span class="text-l">Вы не можете оформить заказ пока корзина пуста</span>
                    <NuxtLink to="/catalog" class="button-m mt-24">Перейти в каталог</NuxtLink>
                </div>
            </div>
        </section>
    </template>

</template>

<style lang="scss">
    [data-checkout-page] .container {
        width: min(100%, 1248px);
    }
</style>