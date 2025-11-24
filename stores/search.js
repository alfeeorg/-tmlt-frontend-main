import { defineStore, skipHydrate  } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

// Поиск
export const useSearchStore = defineStore('search', () => {
    // Функционал поиска
    const config = useRuntimeConfig(),
          searchLoader = ref(false),
          synonyms = ref([]),
          categories = ref([]),
          priceCategories = ref([]),
          products = ref([])

    const getResults = async (query) => {
        clearResults()
        searchLoader.value = true
        const { data: searchResponse } = await useAsyncData(
            'searchResponse', 
            async () => {
                const searchData = $fetch(`${config.public.api_url_common}/api/search?_city=${config.public.active_city}&_q=${query}&limit=1000`)
                return searchData
            }
        )
        synonyms.value = searchResponse.value.synonyms
        categories.value = searchResponse.value.category
        priceCategories.value = searchResponse.value.price_categories
        products.value = searchResponse.value.products
        searchLoader.value = false
    }

    const clearResults = async () => {
        synonyms.value = []
        categories.value = []
        priceCategories.value = []
        products.value = []
    }

    // Функционал истории поиска
    const searchHistory = ref(
        useLocalStorage('pinia/searchHistory', [])
    )
    
    const addToHistory = (query) => {
        if (!searchHistory.value.includes(query)) {
            searchHistory.value.push(query)
        }
    }

    const removeFromHistory = (query) => {
        searchHistory.value = searchHistory.value.filter(item => item !== query)
    }

    return {
        searchLoader,
        synonyms,
        categories,
        priceCategories,
        products,
        getResults,
        clearResults,
        searchHistory: skipHydrate(searchHistory),
        addToHistory,
        removeFromHistory
    }
})