<script setup>
import { useDefaultCityStore } from '/stores/defaultCity'
const defaultCityStore = useDefaultCityStore()

// Объект для хранения информации о типах доставки
const visibleDeliveryTypes = ref({
    typeStore: false,
    typeCourier: false,
    typeDelivery: false
})

// Функция для обновления типов доставки в зависимости от города
const updateVisibleDeliveryTypes = (city) => {
    visibleDeliveryTypes.value = {
        typeStore: city === 'Москва' || city === 'Санкт-Петербург',
        typeCourier: city === 'Москва' || city === 'Санкт-Петербург',
        typeDelivery: !(city === 'Москва' || city === 'Санкт-Петербург')
    }

    // Устанавливаем активный тип по умолчанию в зависимости от видимости typeDelivery
    if (visibleDeliveryTypes.value.typeDelivery) {
        updateActiveDeliveryType('delivery')
    } else if (visibleDeliveryTypes.value.typeStore) {
        updateActiveDeliveryType('store')
    }
}

// Вызываем функцию при монтировании компонента
onMounted(() => {
    updateVisibleDeliveryTypes(defaultCityStore.defaultCity)
})

// Используем watch для отслеживания изменений в городе из хранилища
watch(() => defaultCityStore.defaultCity, updateVisibleDeliveryTypes)

// Активный тип доставки
const activeDeliveryType = ref(null)

// Функция для обновления активного типа доставки
const updateActiveDeliveryType = (type) => {
    activeDeliveryType.value = type
}
</script>

<template>
    <div class="delivery-type__variants d-flex f-row gap-8">
        <button 
            v-if="visibleDeliveryTypes.typeStore"
            @click="updateActiveDeliveryType('store')"
            type="button"
            :class="['delivery-type__variants_item d-flex f-column j-center border-radius-12 w-100 pt-12 pb-12 pl-16 pr-16 pos-rel anim-fast', { 'active': activeDeliveryType === 'store' }]"
        >
            <span class="delivery-type__variants_title text-m color-gray800 cup">Со склада</span>
            <span class="text-s color-gray700 cup">2 склада</span>
            <svg class="svg w-32px h-32px pos-abs r-16">
                <use xlink:href="/sprite.svg#sprite--store"></use>
            </svg>
        </button>
        <button 
            v-if="visibleDeliveryTypes.typeCourier"
            @click="updateActiveDeliveryType('courier')"
            type="button"
            :class="['delivery-type__variants_item d-flex f-column j-center border-radius-12 w-100 pt-12 pb-12 pl-16 pr-16 pos-rel anim-fast', { 'active': activeDeliveryType === 'courier' }]"
        >
            <span class="delivery-type__variants_title text-m color-gray800 cup">Доставка курьером</span>
            <span class="text-s color-gray700 cup">Завтра, от 1 500 ₽</span>
            <svg class="svg w-32px h-32px pos-abs r-16">
                <use xlink:href="/sprite.svg#sprite--delivery"></use>
            </svg>
        </button>
        <button 
            v-if="visibleDeliveryTypes.typeDelivery"
            @click="updateActiveDeliveryType('delivery')"
            type="button"
            :class="['delivery-type__variants_item d-flex f-column j-center border-radius-12 w-100 pt-12 pb-12 pl-16 pr-16 pos-rel anim-fast', { 'active': activeDeliveryType === 'delivery' }]"
        >
            <span class="delivery-type__variants_title text-m color-gray800 cup">Деловые линии</span>
            <span class="text-s color-gray700 cup">Послезавтра, от 1 500 ₽</span>
            <svg class="svg w-32px h-32px pos-abs r-16">
                <use xlink:href="/sprite.svg#sprite--delivery"></use>
            </svg>
        </button>
    </div>
    <div class="delivery-type__content">
        <div :class="['delivery-type__content_item', { 'active': activeDeliveryType === 'store' }]">
            Со склада
        </div>
        <div :class="['delivery-type__content_item', { 'active': activeDeliveryType === 'courier' }]">
            Доставка курьером
        </div>
        <div :class="['delivery-type__content_item', { 'active': activeDeliveryType === 'delivery' }]">
            Деловые линии
        </div>
    </div>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';
.delivery {
    &-type {
        &__variants {
            &_item {
                background: transparent;
                border: 2px solid $gray500;
                transition: $animation-fast;
                &.active {
                    background: $gray400;
                    border: 2px solid $gray400;
                    transition: $animation-fast;
                    .delivery-type__variants_title {
                        color: $primary;
                        transition: $animation-fast;
                    }
                    &:hover {
                        background: $gray400;
                        .delivery-type__variants_title {
                            color: $primary;
                            transition: $animation-fast;
                        }
                    }
                }
                &:hover {
                    background: $gray400;
                    border: 2px solid $gray400;
                    cursor: pointer;
                    transition: $animation-fast;
                }
            }
        }
        &__content {
            &_item {
                height: 0;
                opacity: 0;
                visibility: hidden;
                z-index: -1;
                overflow: hidden;
                &.active {
                    height: auto;
                    opacity: 1;
                    visibility: visible;
                    z-index: 100;
                }
            }
        }
    }
}
</style>

<!-- <template>
    <section class="checkout-delivery__wrap">
        <div class="container">
            <div class="checkout-delivery d-flex f-row mob-f-column a-center gap-24 tabS-gap-12">
                <div class="checkout-delivery__tabs d-flex f-row a-center bg-color-gray500 border-radius-12 p-4">
                    <button 
                        v-for="tab in tabs"
                        :key="tab.id"
                        @click="$emit('changeTab', tab.id)"
                        :class="['checkout-delivery__tabs_item', 'button-m', 'cup', { 'active': activeTab === tab.id }]"
                    >
                        <span class="cup mob-text-m">
                            {{ tab.name }}
                        </span>
                    </button>
                </div>
                <div class="checkout-delivery__legalperson bg-color-gray200 button-border-1 border-color-gray500 border-radius-12 h-52px mob-w-100 pt-16 tabS-pt-16 pb-16 tabS-pb-16 pl-18 tabS-pl-18 pr-48 tabS-pr-18">
                    <div class="custom-checkbox__wrap">
                        <input
                            type="checkbox"
                            name="legalperson"
                            id="legalperson"
                            class="custom-checkbox"
                            @click="$emit('toggleLegalPerson')"
                        >
                        <label for="legalperson"><span class="text-m tabS-text-s mob-text-m ml-12">Оформить на юридическое лицо</span></label>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    isLegalPerson: {
        type: Boolean,
        required: true
    },
    activeTab: {
        type: String,
        required: true
    },
    tabs: {
        type: Array,
        required: true
    }
})

// Табы
const changeTab = (tabId) => {
    emit('changeTab', tabId)
}

// Чекбокс юр.лица
const toggleLegalPerson = () => {
    emit('toggleLegalPerson')
}
</script>

<style>

</style> -->