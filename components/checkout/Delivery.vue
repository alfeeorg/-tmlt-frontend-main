<template>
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

</style>