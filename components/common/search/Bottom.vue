<script setup>

</script>

<template>
    <div class="search-popup__contacts text-s d-flex f-column a-center j-center bg-color-gray200 gap-4 p-16">
        <span class="color-gray700 t-center">Не можете найти нужную продукцию? Возможно она у нас есть!</span>
        <p class="color-gray900 t-center">Позвоните нам на горячую линию 
            <template v-for="(contact, index) in contacts?.parts" :key="index">
                <a
                    v-if="contact.show"
                    :href="`tel:${contact.phone.replace(/\D/g, '')}`"
                    :title="contact.phone"
                    class="color-primary color-hover-gray900"
                >
                    {{ contact.phone }}
                </a>
            </template>
        </p>
    </div>
</template>