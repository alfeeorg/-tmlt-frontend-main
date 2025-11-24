<template>
    <div class="requisites d-flex f-wrap gap-row-16 gap-col-12">
        <div
            v-for="(item, index) in requisitesList" 
            :key="index"
            @click="copyValue(item.value)"
            class="requisites-item d-flex f-column j-center bg-color-gray500 border-radius-10 pos-rel w-100 gap-4 pt-8 pb-8 pl-16 pr-44"
        >
            <span class="requisites-title text-s color-gray700">{{ item.name }}</span>
            <span class="requisites-value text-m mob-text-s color-gray900">{{ item.value }}</span>
            <svg class="requisites-item__copy color-gray600 color-hover-gray900 w-24px h-24px pos-abs r-16">
                <use xlink:href="/sprite.svg#sprite--copy"></use>
            </svg>
        </div>
    </div>
</template>


<script setup>
const { notify } = useNotification()

const requisitesList = [
    {
        name: 'Название компании',
        value: requisites.value.company_name
    },
    {
        name: 'ОГРН',
        value: requisites.value.ogrn
    },
    {
        name: 'ИНН',
        value: requisites.value.inn
    },
    {
        name: 'КПП',
        value: requisites.value.kpp
    },
    {
        name: 'Юридический и почтовый адрес',
        value: requisites.value.ur_adress
    },
    {
        name: 'Банковские реквизиты',
        value: requisites.value.bank
    },
    {
        name: 'БИК',
        value: requisites.value.bik
    },
    {
        name: 'Расчетный счёт',
        value: requisites.value.r_account
    },
    {
        name: 'Корреспондентский счёт',
        value: requisites.value.cor_account
    }
]

// Функция для копирования значения
function copyValue(value) {
    if (value) {
        navigator.clipboard.writeText(value)
            .then(() => {
                notify({
                    type: "success",
                    title: "Значение скопировано!",
                })
            })
            .catch((error) => {
                notify({
                    type: "error",
                    title: "Ошибка при копировании",
                })
                console.error('Ошибка при копировании: ', error);
            });
    }
}
</script>

<style></style>