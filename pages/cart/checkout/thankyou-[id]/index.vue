<script setup>
import { useOrderStore } from '/stores/order'
definePageMeta({
    layout: "minimal",
})
useHead({
    htmlAttrs: { 'data-thankyou-page': true },
    title: 'Спасибо за заказ',
    meta: [
        { property: 'og:title', name: 'og:title', content: 'Спасибо за заказ' },
        { name: 'description', content: 'Спасибо за заказ' },
        {
            property: 'og:description',
            name: 'og:description',
            content: 'Спасибо за заказ',
        },
    ],
})
const slug = useRoute().params.id
const orderStore = useOrderStore(),
      config = useRuntimeConfig()

const dataPage = {
    menu_title: 'Спасибо за заказ',
    url: `cart/checkout/thankyou-${slug}`,
}
</script>

<template>
    <Breadcrumbs :data="dataPage" />
    <PageTitle>Спасибо за заказ</PageTitle>
    <PageSubTitle>Ваш заказ принят и взят в обработку. <br>В ближайшее время с вами свяжется наш специалист.</PageSubTitle>
    <section class="thankyou-wrap mt-40 tabS-mt-24">
        <div class="container">
            <div class="thankyou d-flex tabS-f-column j-sb a-start gap-40 lapS-gap-20 tabS-gap-12">
                <div class="thankyou-info border-radius-16 button-border-1 border-color-gray500 bg-color-gray200 overflow-hidden">
                    <div class="thankyou-info__header w-100 p-24 tabS-pb-16 bg-color-gray400">
                        <template v-for="order in orderStore.orderData" :key="order.orderId">
                            <span class="text-m">Заказ №{{ order.orderId }}</span>
                        </template>
                        <div class="d-flex a-center j-sb mt-8">
                            <div class="thankyou-info__status d-flex a-center gap-8">
                                <span class="d-block w-12px h-12px border-radius-16" style="background: #21BD43"></span>
                                <span class="title-h5">Заказ принят</span>
                            </div>
                            <!-- <button class="button-s button-icon-s icon-16 bg-color-none bg-color-hover-none color-primary h-auto gap-8 p-0">
                                <svg>
                                    <use xlink:href="/sprite.svg#sprite--print"></use>
                                </svg>
                                Распечатать
                            </button> -->
                        </div>
                    </div>
                    <div class="thankyou-info__content d-flex f-column pt-24 pl-24 pr-24 mb-20 tabS-mb-24">
                        <span class="text-m mob-text-s fw-600">Информация о заказе</span>
                        <ul class="d-flex f-column gap-8 lstn p-0 mt-12">
                            <li v-for="order in orderStore.orderData" :key="order.total_price" class="text-s color-gray700">Итого<span class="color-gray900">&nbsp;—&nbsp;{{ order.total_price }}&nbsp;₽</span></li>
                        </ul>
                        
                        <span class="text-m mob-text-s fw-600 mt-20">
                            Способ получения:&nbsp;
                            <template 
                                v-for="order in orderStore.orderData"
                                :key="order.delivery_type"
                            >
                                <span class="color-gray700">{{ order.delivery_type }}</span>
                            </template>
                        </span>
                        <ul class="d-flex f-column gap-8 lstn p-0 mt-12">

                            <template
                                v-for="order in orderStore.orderData" 
                                :key="order.checkoutDeliveryAddress" 
                            >
                                <li 
                                    v-if="order.checkoutDeliveryAddress"
                                    class="text-s color-gray700"
                                >
                                    Адрес доставки
                                    <span class="color-gray900">&nbsp;—&nbsp;
                                        {{ order.checkoutDeliveryAddress }}
                                    </span>
                                </li>
                            </template>

                            <template
                                v-for="order in orderStore.orderData" 
                                :key="order.checkoutPickupDate"
                            >
                                <li
                                    v-if="order.checkoutPickupDate"
                                    class="text-s color-gray700"
                                >
                                    Дата
                                    <span class="color-gray900">&nbsp;—&nbsp;{{ order.checkoutPickupDate }}</span>
                                </li>
                                <li
                                    v-if="order.checkoutPickupDate"
                                    class="text-s color-gray700"
                                >
                                    Адрес
                                    <span class="color-gray900">&nbsp;—&nbsp;Ленинградская область, г. Санкт-Петербург, ул. Заповедная 52Ж</span>
                                </li>
                            </template>

                            <li 
                                v-for="order in orderStore.orderData" :key="order.total_price" 
                                class="text-s color-gray700">
                                Получатель
                                <span class="color-gray900">&nbsp;—&nbsp;
                                    {{ order.checkoutFIO }},&nbsp;
                                    {{ order.checkoutPhone }},&nbsp;
                                    {{ order.checkoutEmail }}
                                </span>
                            </li>

                            <template
                                v-for="order in orderStore.orderData" 
                                :key="order.checkoutCompany"
                            >
                                <li 
                                    v-if="order.checkoutCompany 
                                        && order.checkoutCompanyINN 
                                        && order.checkoutCompanyKPP 
                                        && order.checkoutCompanyOGRN 
                                        && order.checkoutCompanyAddress
                                    "
                                    class="text-s color-gray700"
                                >
                                    Юр. лицо
                                    <span class="color-gray900">&nbsp;—&nbsp;
                                        {{ order.checkoutCompany }},&nbsp;
                                        инн:  {{ order.checkoutCompanyINN }},&nbsp;
                                        кпп:  {{ order.checkoutCompanyKPP }},&nbsp;
                                        огрн:  {{ order.checkoutCompanyOGRN }},&nbsp;
                                        юр.адрес:  {{ order.checkoutCompanyAddress }}&nbsp;
                                    </span>
                                </li>
                                <li
                                    v-if="order.checkoutBank 
                                        && order.checkoutBankBIC 
                                        && order.checkoutBankPaymentAccount
                                        && order.checkoutBankCorrespondentAccount
                                    "
                                    class="text-s color-gray700"
                                >
                                    Банк
                                    <span class="color-gray900">&nbsp;—&nbsp;
                                        {{ order.checkoutBank }},&nbsp;
                                        бик:  {{ order.checkoutBankBIC }},&nbsp;
                                        кор/с:  {{ order.checkoutBankCorrespondentAccount }},&nbsp;
                                        р/с:  {{ order.checkoutBankPaymentAccount }}&nbsp;
                                    </span>
                                </li>
                            </template>

                            <template
                                v-for="order in orderStore.orderData" 
                                :key="order.checkoutObjectFIO" 
                            >
                                <li 
                                    v-if="order.checkoutObjectFIO && order.checkoutObjectPhone && order.checkoutObjectPost"
                                    class="text-s color-gray700"
                                >
                                    Контакты на объекте
                                    <span class="color-gray900">&nbsp;—&nbsp;
                                        {{ order.checkoutObjectFIO }},&nbsp;
                                        {{ order.checkoutObjectPhone }},&nbsp;
                                        {{ order.checkoutObjectPost }}
                                    </span>
                                </li>
                            </template>

                            <template
                                v-for="order in orderStore.orderData" 
                                :key="order.checkoutObjectComment" 
                            >
                                <li 
                                    v-if="order.checkoutObjectComment"
                                    class="text-s color-gray700"
                                >
                                    Комментарий
                                    <span class="color-gray900">&nbsp;—&nbsp;
                                        {{ order.checkoutObjectComment }}
                                    </span>
                                </li>
                            </template>

                        </ul>
                    </div>
                </div>
                <div class="thankyou-requisites">
                    <h3 class="title-h4">Прямой банковский перевод</h3>
                    <p class="text-s mt-8">Не переводите оплату, пока с вами не свяжется ответственный менеджер</p>
                    <p class="text-s color-primary mt-24">Персонализированный эквайринг выставленный менеджером компании. Предоплата по предварительному согласованию укомплектованного заказа – 100%</p>
                    <commonRequisites />
                    <NuxtLink to="/" class="button-l w-100 p-16 mt-24">На главную</NuxtLink>
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss">
    [data-thankyou-page] .container {
        width: min(100%, 1248px);
    }
    .thankyou {
        &-requisites {
            .requisites {
                margin-top: 24px;
                &-item {
                    &:nth-child(7),
                    &:nth-child(8) {
                        flex: 1;
                    }
                }
            }
        }
    }
</style>