<script setup>
import { useCartStore } from '/stores/cart'
import { useOrderStore } from '/stores/order'
import { useVuelidate } from '@vuelidate/core'
import { formData } from '/forms/fields/checkoutFormData'
import { baseRules, companyRules, bankRules, deliveryRules, pickupRules } from '/forms/rules/checkoutValidationRules' 
import { useGeoStore } from '/stores/useGeoStore'

loadGeo()

const cartStore = useCartStore(),
      orderStore = useOrderStore(),
      userInfo = useGeoStore(),
      config = useRuntimeConfig()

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
const activeTab = ref('deliveryAddress')
const tabs = [
    { id: 'deliveryAddress', name: 'Доставка по адресу', type: 'Доставка' },
    { id: 'deliveryPickup', name: 'Самовывоз', type: 'Самовывоз' },
]
const changeTab = (tabId) => {
    activeTab.value = tabId
}
const activeTabType = computed(() => {
    const activeTabInfo = tabs.find(tab => tab.id === activeTab.value)
    return activeTabInfo ? activeTabInfo.type : ''
})

// Чекбокс для юр.лиц
const isLegalPerson = ref(false)
const toggleLegalPerson = () => {
    isLegalPerson.value = !isLegalPerson.value
}

// Переменные
// Общий вес с ценой, список товаров (для отправки в админку)
const totalWeight = cartStore.totalItemsWeight(),
      totalPrice = cartStore.totalItemsPrice().toFixed(2)

let productsList = ref([])
cartStore.productsCart.forEach(el => {
    let productID = el.id
    let productName = el.menu_title
    let productQuantity = el.quantity
    let productPrice = el.price
    productsList.value.push({ id: productID, product_name: productName, count: productQuantity, price: productPrice })
})

// Рандомное значение для ссылки
const randomValue = ref(null)
const generateRandomValue = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    const charactersLength = characters.length

    for (let i = 0; i < 10; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength))
    }

    randomValue.value = result
}

// Валидация формы и отправка
const rules = computed(() => {
    const selectedRules = activeTab.value === 'deliveryAddress' ? deliveryRules : pickupRules
    const finalRules = isLegalPerson.value ? { ...baseRules, ...selectedRules, ...companyRules, ...bankRules } : { ...baseRules, ...selectedRules }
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
    generateRandomValue()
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

        dataForm.append('ip', userInfo.userIP)
        dataForm.append('location', userInfo.userCity)
        dataForm.append('activeDomain', config.public.active_domain_clear)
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
                orderStore.saveOrderData(formData, activeTabType.value, totalWeight, totalPrice, productsList, data.order_id)
                clearForm()
                cartStore.cartClear()
                ym(config.public.metrica_id, 'reachGoal', 'cart_order')
                return navigateTo(`/cart/checkout/thankyou-${randomValue.value}`)
            } else {
                
            }
        })
        .catch(error => {
            console.error(error)
        })
    }
}

const productsCount = cartStore.totalItemsCounts()
const productTitles = ['товар', 'товара', 'товаров']
const productDeclension = declensionOfNumber(productsCount, productTitles)

// Установка значений полей о компании в formData
const updateCompanyInfo = (data) => {
    formData.checkoutCompanyINN = data.inn
    formData.checkoutCompanyKPP = data.kpp
    formData.checkoutCompanyOGRN = data.ogrn
    formData.checkoutCompanyAddress = data.address.unrestricted_value
}

// Установка значений полей о банке в formData
const updateBankInfo = (data) => {
    formData.checkoutBankBIC = data.bic
    formData.checkoutBankCorrespondentAccount = data.correspondent_account
}
</script>

<template>
    <section class="back-button__wrap mb-16 mob-mb-12">
        <div class="container">
            <uiBackButton link="/cart">Назад в корзину</uiBackButton>
        </div>
    </section>
    <PageTitle>Оформление доставки заказа</PageTitle>

    <template v-if="productsCount !== 0">
        <checkoutDelivery :activeTab="activeTab" :tabs="tabs" @changeTab="changeTab" :isLegalPerson="isLegalPerson" @toggleLegalPerson="toggleLegalPerson" />
        <section class="checkout-wrap mt-40 tabS-mt-28">
            <div class="container">
                <form 
                    @submit.prevent="submitForm" 
                    class="checkout d-flex tabS-f-column j-sb a-start gap-60 lapS-gap-20 tabS-gap-12"
                >
                    <div class="checkout-form w-100">
                        <div class="checkout-form__info mb-24 tabS-mb-12 tabS-pl-24 tabS-pr-24 tabS-pt-10 tabS-pb-10">
                            <div class="checkout-delivery__method">
                                <span class="checkout-delivery__method_item title-h4">{{ activeTabType }}</span>
                            </div>
                            <span class="text-s color-gray700 d-block mt-12"><span>{{ productsCount }}</span>&nbsp;{{ productDeclension }}<template v-if="cartStore.totalItemsWeight() > 0">&nbsp;•&nbsp;Вес&nbsp;—&nbsp;<span>{{ cartStore.totalItemsWeight() }}</span>&nbsp;кг</template></span>
                        </div>

                        <div class="checkout-form__item checkout-form__receiver d-flex f-wrap bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 gap-12 p-24">
                            <span class="checkout-form__title title-h4 w-100 mb-12">Получатель</span>
                            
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
                                <commonCompanyInfo :formData="formData" :validate="v$" @updateCompanyInfo="updateCompanyInfo" @updateBankInfo="updateBankInfo"/>
                            </div>
                        </div>

                        <div 
                            v-if="activeTab === 'deliveryAddress'"
                            class="checkout-form__item checkout-form__address bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 p-24 mt-12"
                        >
                            <span class="checkout-form__title title-h4 w-100 mb-12">Данные для доставки</span>
                            <div class="w-100 pos-rel">
                                <UiAddressField
                                    v-model="formData.checkoutDeliveryAddress"
                                    label="Адрес" 
                                    type="text" 
                                    name="checkout-address" 
                                    placeholder="Адрес" 
                                    id="checkout-address"
                                    :class="{
                                        'input-error' :v$.checkoutDeliveryAddress.$error
                                    }"
                                />
                            </div>
                        </div>

                        <div 
                            v-if="activeTab === 'deliveryAddress'"
                            class="checkout-form__item checkout-form__contacts bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 p-24 mt-12"
                        >
                            <span class="checkout-form__title title-h4 w-100 mb-12">Контакты на объекте</span>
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
                        
                        <div 
                            v-if="activeTab === 'deliveryPickup'"
                            class="checkout-form__item checkout-form__pickup_address bg-color-gray200 button-border-1 border-color-gray500 border-radius-24 p-24 mt-12"
                        >
                            <span class="checkout-form__title title-h4 w-100 mb-12">Адрес</span>
                            <div class="w-100">
                                <uiInputField  
                                    v-model="formData.checkoutPickupDate" 
                                    label="Дата получения" 
                                    type="date" 
                                    name="checkout-pickup-date" 
                                    placeholder="Дата получения" 
                                    id="checkout-pickup-date"
                                    :class="{
                                        'input-error' :v$.checkoutPickupDate.$error
                                    }" 
                                />
                            </div>
                            <div class="checkout-form__pickup_address_info mt-12 w-100">
                                <span class="text-s color-gray900 opacity-4">Адрес</span>
                                <p class="text-m mb-8">Ленинградская область, г. Санкт-Петербург, ул. Заповедная 52Ж</p>
                                <span class="text-s color-gray900 opacity-4">Склад работает с 9 до 17:00, с понедельника по пятницу</span>
                                <div class="checkout-form__pickup_address_map border-radius-16 overflow-hidden w-100 mt-24">
                                    <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A46ffe73a27cccb83af959385c5b3182fd46f36460da5be0ceb9c12dac32ebe5b&amp;source=constructor" width="100%" height="400" frameborder="0"></iframe>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div class="checkout-totals tabS-p-24">
                        <div class="checkout-totals__price title-h3 d-flex j-sb a-center mb-12">
                            <span class="fw-500">Итого</span>
                            <span class="fw-600">{{ priceFormat(cartStore.totalItemsPrice()) }} ₽</span>
                        </div>
                        <div class="checkout-totals__items d-flex j-sb a-center mb-6 text-s color-gray700">
                            <span>Товары:&nbsp;<span>{{ cartStore.totalItemsCounts() }}</span><template v-if="cartStore.totalItemsWeight() > 0">&nbsp;•&nbsp;<span>{{ cartStore.totalItemsWeight() }}</span>&nbsp;кг</template></span>
                            <span>{{ priceFormat(cartStore.totalItemsPrice()) }} ₽</span>
                        </div>
                        <button
                            type="submit"
                            class="button-m p-16 mt-20 w-100 bg-color-hover-primary-secondary color-hover-primary"
                        >
                            Подтвердить заказ
                        </button>
                        
                        <p class="text-s mt-20 fw-700" v-if="activeTab === 'deliveryAddress'">Доставка по Санкт-Петербургу</p>
                        <p class="text-s mt-6 color-gray700" v-if="activeTab === 'deliveryAddress'">
                            Доставка осуществляется по будням в рабочее время.
                            В случае необходимости осуществить доставку в вечернее время или выходной день, просим вас обсудить этот момент с нашими специалистами заранее.
                            Стоимость доставки:
                            2400 руб. в пределах КАД
                        </p>
                            
                        <p class="text-s mt-20 fw-700" v-if="activeTab === 'deliveryAddress'">Доставка по России</p>
                        <p class="text-s mt-6 color-gray700" v-if="activeTab === 'deliveryAddress'">
                            Доставка по России осуществляется крупнейшими транспортными компаниями, после полной предоплаты за товар. Чтобы узнать стоимость доставки до вашего региона свяжитесь с нашими специалистами.
                            Стоимость доставки до терминалов ТК Деловые Линии – 1300 руб.
                        </p>
                            
                        <p class="text-s mt-20 fw-700" v-if="activeTab === 'deliveryPickup'">Самовывоз</p>
                        <p class="text-s mt-6 color-gray700" v-if="activeTab === 'deliveryPickup'">Адрес нашего склада: Ленинградская область, г. Санкт-Петербург, ул. Заповедная 52Ж</p>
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