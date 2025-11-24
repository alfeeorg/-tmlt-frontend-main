import { defineStore, skipHydrate } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

// Активный город
export const useDefaultCityStore = defineStore('defaultCity', () => {
    const defaultCity = ref(useLocalStorage('pinia/defaultCity', null))

    // Установка города
    function selectCity(city) {
        defaultCity.value = city
    }

    return {
        defaultCity: skipHydrate(defaultCity), selectCity
    }
})