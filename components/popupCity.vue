<template>
    <button 
        type="button"
        @click="openModal()"
        class="d-flex f-column j-center bg-color-gray400 bg-color-hover-primary-secondary button-border-none border-radius-12 w-100 pt-8 pb-8 pl-20 pr-20 pos-rel anim-fast"
    >
        <span class="text-s color-gray700 cup">Город доставки</span>
        <span class="text-m color-gray800 cup">{{ defaultCityStore.defaultCity }}</span>
        <svg class="svg w-20px h-20px pos-abs r-20">
            <use xlink:href="/sprite.svg#sprite--arrow1-right"></use>
        </svg>
    </button>
    
    <!-- <Teleport to="body">
        <div 
            v-if="isOpenPopup"
            @click="closeModal()"
            class="modal"
            :class="{ open: toggleOpenClass }"
        >
            <div class="modal-city__wrap" @click.stop>
                <div class="popup-city__wrap popup bg-color-gray200" id="selectCity">
                    <button class="is-close" @click="closeModal()">
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--cross-32"></use>
                        </svg>
                    </button>
                    <div class="popup-city__content popup-content d-flex f-column gap-24">
                        <span class="title-h3">Выбор города доставки</span>
                        <div class="popup-city__search">

                        </div>
                        <ul class="popup-city__popular d-flex f-row f-wrap a-center gap-8 p-0 m-0 lstn">
                            <li 
                                v-for="(city, index) in popularCities"
                                :key="index"
                                :class="['popup-city__popular_item pt-8 pb-8 pl-16 pr-16 border-radius-8 text-m color-gray800 cup', { active: isCityActive(getCityName(city)) }]"
                                @click="defaultCityStore.selectCity(getCityName(city)), closeModal()"
                            >
                                {{ getCityName(city) }}
                            </li>
                        </ul>
                        <div class="popup-city__list">
                            <ul class="d-flex f-column a-center p-0 m-0 lstn">
                                <li 
                                    v-for="(city, index) in sortedAndFilteredCities"
                                    :key="index"
                                    :class="['popup-city__list_item w-100 pt-8 pb-8 pl-12 pr-12 border-radius-8 text-m color-gray800 cup', { active: isCityActive(getCityName(city)) }]"
                                    @click="defaultCityStore.selectCity(getCityName(city)), closeModal()"
                                >
                                    {{ getCityName(city) }}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Teleport> -->
</template>

<script setup>
// import { useDefaultCityStore } from '/stores/defaultCity'
// import { fileData } from '~/composables/getCities'
// const config = useRuntimeConfig()

// const isOpenPopup = ref(false)
// const toggleOpenClass = ref(false)
// function openModal() {
//     isOpenPopup.value = true
//     setTimeout(() => {
//         toggleOpenClass.value = true
//     }, 100);
// }
// function closeModal() {
//     toggleOpenClass.value = false
//     setTimeout(() => {
//         isOpenPopup.value = false
//     }, 300);
// }

// const cities = fileData.value,
//       popularCities = ref([]),
//       sortedAndFilteredCities = ref([])

// const getCityName = (city) => {
//     return city[9] || city[7] || city[5]
// }

// onMounted(() => {
//     sortedAndFilteredCities.value = [...cities.data]
//         .filter((city) => parseInt(city[22]) > 200000)
//         .sort((a, b) => getCityName(a).localeCompare(getCityName(b)))

        
//     popularCities.value = [...cities.data].filter((city) => parseInt(city[22]) > 999999).sort((a, b) => parseInt(b[22]) - parseInt(a[22]));
// })


// // Город по дефолту и переключение города
// const defaultCityStore = useDefaultCityStore()

// // Проверяем, установлен ли город в хранилище
// if (!defaultCityStore.defaultCity) {
//     // Определяем активный город на основе config.public.active_domain_clear
//     if (config.public.active_domain_clear === 'tmlt.ru') {
//         defaultCityStore.selectCity('Москва')
//     } else if (config.public.active_domain_clear === 'spb.tmlt.ru') {
//         defaultCityStore.selectCity('Санкт-Петербург')
//     } else {
//         defaultCityStore.selectCity('Москва')
//     }
// }

// // Вычисляемое свойство, которое определяет, активен ли текущий город
// const isCityActive = (city) => {
//     return city === defaultCityStore.defaultCity
// }

// // Активный город при монтировании
// onMounted(() => {
//     const savedSelectCity = defaultCityStore.defaultCity
//     if (savedSelectCity) {
//         defaultCityStore.selectCity(savedSelectCity)
//     }
// })
</script>

  
<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';
.modal {
    opacity: 0;
    visibility: hidden;
    position: fixed;
    display: flex;
    align-items: center;
    justify-content: center;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    z-index: 300;
    background: rgba(0,0,0,0.8);
    transition: $animation-fast;
    &.open {
        opacity: 1;
        visibility: visible;
        transition: $animation-fast;
    }
    &-city {
        &__wrap {
            width: 100%;
            max-width: 720px;
        }
    }
}
.popup {
    padding: 32px;
    border-radius: 24px;
    &-city {
        &__popular {
            &_item {
                background: $gray400;
                border: 1px solid $gray400;
                transition: $animation-fast;
                &.active {
                    order: -1;
                    background: transparent;
                    border: 1px solid $primary;
                    transition: $animation-fast;
                    &:hover {
                        background: transparent;
                    }
                }
                &:hover {
                    background: $primary-secondary;
                    transition: $animation-fast;
                }
            }
        }
        &__list {
            &_item {
                transition: $animation-fast;
                &.active {
                    order: -1;
                    background: $primary-secondary;
                    transition: $animation-fast;
                    &:hover {
                        background: $primary-secondary;
                    }
                }
                &:hover {
                    background: $gray400;
                    transition: $animation-fast;
                }
            }
            ul {
                height: 100%;
                max-height: 360px;
                overflow-y: scroll;
            }
        }
    }
}
</style>