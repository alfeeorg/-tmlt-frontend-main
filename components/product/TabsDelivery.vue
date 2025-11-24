<script setup>

</script>

<template>
    <div class="product-tabs__content_item product-tabs__content_delivery">
        <h3 class="title-h4 d-none mob-d-block">Доставка</h3>
        <div class="product-tabs__delivery">
            <div class="product-tabs__delivery_content" v-html="deliveryContent"></div>
            <div class="product-delivery d-flex f-column pt-24">
                <div
                    v-for="contact in contacts?.parts" :key="contact.id" 
                    class="product-delivery__item d-flex f-column"
                >
                    <span class="product-delivery__title text-m color-gray700">{{ contact.type }}</span>
                    <span class="product-delivery__value text-m color-gray900 w-maxc cut mt-4">{{ contact.adress }}</span>
                    <span class="product-delivery__title text-m color-gray700 mt-14">Номер телефона</span>
                    <a v-bind:href="'tel:' + contact.phone.replace(/\D/g, '')" class="product-delivery__phone text-m color-primary color-hover-gray900 w-maxc mt-4">{{ contact.phone }}</a>
                </div>
            </div>
        </div>
    </div>
</template>