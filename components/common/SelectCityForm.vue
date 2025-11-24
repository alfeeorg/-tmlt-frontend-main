<template>
    <div class="select-city">
        <div class="select-wrap" ref="selectCity" @click="toggleActiveClass">
            <button class="select-button">
                <span class="title-h3 mob-title-h4 color-primary cup">{{ selectedCity }}</span>
                <svg class="select-button__icon select-button__icon_chevron">
                    <use xlink:href="/sprite.svg#sprite--faq-chevron"></use>
                </svg>
            </button>
            <div class="select-list">
                <span
                    v-for="(option, index) in selectCityOptions"
                    :key="index"
                    @click="updateSelectedCity(option.formText)"
                    class="select-list__item text-m color-gray900 cup"
                >
                    {{ option.selectText }}
                </span>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()

const selectCity = ref(null)
let selectedCity = ref()

const selectCityOptions = [
    { formText: 'Москву', selectText: 'Москва' },
    { formText: 'Санкт-Петербург', selectText: 'Санкт-Петербург' },
]

const toggleActiveClass = () => {
    selectCity.value.classList.toggle('active')
}

const updateSelectedCity = (city) => {
    selectedCity.value = city
}

const handleClickOutside = (event) => {
    if (selectCity.value && !selectCity.value.contains(event.target)) {
        selectCity.value.classList.remove('active')
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
})

// Определить активный город на основе config.public.active_domain_clear
if (config.public.active_domain_clear === 'tmlt.ru') {
    selectedCity.value = 'Москву'
} else if (config.public.active_domain_clear === 'spb.tmlt.ru') {
    selectedCity.value = 'Санкт-Петербург'
} else {
    selectedCity.value = 'Москву'
}
</script>

<style lang="scss" scoped>
    @import '@/assets/styles/mixins/_vars.scss';
    .select {
        &-wrap {
            position: relative;
            &.active {
                .select-button {
                    border-radius: 11px 11px 0 0;
                }
                .select-button__icon_chevron {
                    transform: rotate(180deg);
                    transition: $animation-fast;
                }
                .select-list {
                    height: auto;
                    opacity: 1;
                    z-index: 10;
                    visibility: visible;
                }
            }
        }
        &-button {
            display: flex;
            align-items: center;
            padding: 0;
            border: 0;
            background: transparent;
            cursor: pointer;
            &__icon {
                &_chevron {
                    width: 32px;
                    height: 32px;
                    color: $primary;
                    transition: $animation-fast;
                }
                @media screen and (max-width: $mobile) {
                    width: 16px;
                    height: 16px;
                    margin-left: 6px;
                }
            }
        }
        &-list {
            position: absolute;
            left: 0;
            width: auto;
            height: 0;
            margin-top: 7px;
            margin-left: 10px;
            padding: 3px;
            display: flex;
            flex-direction: column;
            border-radius: 11px;
            background: $gray200;
            box-shadow: 0px 0px 14px 0px rgba(0, 0, 0, .05);
            opacity: 0;
            z-index: 0;
            visibility: hidden;
            @media screen and (max-width: $mobile) {
                margin-left: 0;
            }
            &__item {
                padding: 6px 12px;
                white-space: pre;
                border-radius: 8px;
                transition: $animation-fast;
                &:hover {
                    color: $primary;
                    background: $gray400;
                    transition: $animation-fast;
                }
            }
        }
    }
</style>