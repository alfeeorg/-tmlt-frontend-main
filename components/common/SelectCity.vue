<template>
    <div class="select-city">
        <div
            class="select-wrap"
            ref="selectCity"
            @click="toggleActiveClass"
        >
            <button
                class="select-button"
                type="button"
            >
                <svg class="select-button__icon select-button__icon_pin">
                    <use xlink:href="/sprite.svg#sprite--map-pin"></use>
                </svg>
                <span class="text-s color-gray900 cup pre">{{ activeCity }}</span>
                <svg class="select-button__icon select-button__icon_chevron">
                    <use xlink:href="/sprite.svg#sprite--faq-chevron"></use>
                </svg>
            </button>
            <div class="select-list">
                <template
                    v-for="(option, index) in selectCityOptions"
                    :key="index"
                >
                    <span
                        v-if="activeCity === option.text"
                        class="select-list__item d-flex f-row a-center j-sb text-s color-primary pos-rel cud"
                    >
                        {{ option.text }}
                        <span class="select-list__item_icon"></span>
                    </span>
                    <a
                        v-else
                        :href="option.href"
                        @click="updateSelectedCity(option.text)"
                        class="select-list__item text-s color-gray900"
                    >
                        {{ option.text }}
                    </a>
                </template>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const selectCity = ref(null)
let selectedCity = ref('Москва')

// Получаем активную ссылку при перезагрузке страницы и при навигации по страницам
const nuxtApp = useNuxtApp()

const urlWhenLoad = useRoute().href,
      urlWhenNavigate = ref()
      
nuxtApp.hook('page:loading:end', () => {
    urlWhenNavigate.value = useRequestURL().pathname
})

const selectCityOptions = computed(() => {
    const cities = [
        { text: 'Москва', href: `https://tmlt.ru${ urlWhenNavigate.value ? urlWhenNavigate.value : urlWhenLoad }?change_city` },
        { text: 'Санкт-Петербург', href: `https://spb.tmlt.ru${ urlWhenNavigate.value ? urlWhenNavigate.value : urlWhenLoad }?change_city` },
    ]
    // Сортируем так, чтобы активный город был первым
    return cities.sort((a, b) => {
        if (a.text === activeCity.value) return -1;
        if (b.text === activeCity.value) return 1;
        return 0;
    })
})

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

const activeCity = computed(() => {
    // Определить активный город на основе config.public.active_domain_clear
    if (config.public.active_domain_clear === 'tmlt.ru') {
        return 'Москва'
    } else if (config.public.active_domain_clear === 'spb.tmlt.ru') {
        return 'Санкт-Петербург'
    } else {
        return 'Москва'
    }
})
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
                visibility: visible;
            }
        }
    }

    &-button {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 15px;
        border: 0;
        border-radius: 50px;
        background: $gray500;
        cursor: pointer;

        &__icon {
            &_pin {
                width: 20px;
                height: 20px;
                margin-right: 4px;
            }

            &_chevron {
                width: 16px;
                height: 16px;
                transition: $animation-fast;
            }
        }

        span {
            line-height: 1;
        }
    }

    &-list {
        position: absolute;
        left: 0;
        width: 100%;
        height: 0;
        background: $gray500;
        display: flex;
        flex-direction: column;
        border-radius: 0 0 11px 11px;
        opacity: 0;
        visibility: hidden;

        &__item {
            padding: 6px 12px;
            white-space: pre;
            transition: $animation-fast;
            &:hover {
                color: $primary;
                transition: $animation-fast;
            }
            &_icon {
                width: 8px;
                height: 8px;
                background: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='6' fill='none' viewBox='0 0 8 6'%3E%3Cpath stroke='#006be8' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m1 3 2 2 4-4'/%3E%3C/svg%3E");
                background-size: 8px;
                background-repeat: no-repeat;
            }
        }
    }
}
</style>