<script setup>
import { useSearchStore } from '/stores/search'
const searchStore = useSearchStore()
const appConfig = useAppConfig()

const productsCountTitles = ['товар', 'товара', 'товаров']
const productsCountDeclension = declensionOfNumber(productsCount.value, productsCountTitles)

const searchQuery = ref('') // Поле ввода для поиска
const lastRequestedQuery = ref('') // Последний выполненный запрос
const isSearchInputFocused = ref(false) // Флаг, указывающий, в фокусе ли поле ввода
const isSearchInputFilled = ref(false) // Флаг, указывающий, заполнено ли поле ввода
const isMobile = ref(false) // Если мобильное устройство

let debounceTimeout = null

// Обработчик события клика за пределами элементов поиска
onMounted(() => {
    isMobile.value = window.matchMedia('(max-width: 600px)').matches

    const clickOutsideHandler = (event) => {
        const searchWrap = document.querySelector('.search-wrap')
        const searchInputWrap = document.querySelector('.search-input__wrap')
        // Если клик был сделан за пределами области поля ввода, сбрасываем фокус
        if (searchInputWrap && !searchInputWrap.contains(event.target)) {
            isSearchInputFocused.value = false
        }
        // Если клик был сделан за пределами области элемента поиска, сбрасываем флаг заполнения
        if (searchWrap && !searchWrap.contains(event.target)) {
            isSearchInputFilled.value = false
            document.body.classList.remove('search-opened')
        }
    }
    document.addEventListener('click', clickOutsideHandler)
    onUnmounted(() => {
        document.removeEventListener('click', clickOutsideHandler)
    })
})

// Функция-обработчик события фокуса на поле ввода
function searchInputFocusHandler() {
    if (!isSearchInputFilled.value) {
        isSearchInputFocused.value = true
        checkInputLength()
    }
}

// Возвращает true, если поле ввода содержит текст длиной не менее 1 символа. Используется для отображения кнопок
const isInputFilled = computed(() => searchQuery.value.length >= 1)

// Функция для проверки длины текста в поле ввода
function checkInputLength() {
    if (searchQuery.value.length >= 3) {
        if (lastRequestedQuery.value === searchQuery.value) {
            isSearchInputFilled.value = true
            document.body.classList.add('search-opened')
            return
        }
        isSearchInputFilled.value = true
        document.body.classList.add('search-opened')
        clearTimeout(debounceTimeout)
        debounceTimeout = setTimeout(() => {
            lastRequestedQuery.value = searchQuery.value
            searchStore.getResults(searchQuery.value)
        }, 500)
    } else if (searchQuery.value.length === 0) {
        resetAll()
    }
}

// Сброс бэкдропа, активного поиска и очистка input
function resetAll() {
    searchQuery.value = ''
    searchStore.clearResults()
    isSearchInputFilled.value = false
    document.body.classList.remove('search-opened')
    lastRequestedQuery.value = '' // Сбрасываем последний запрос
}

// История поиска
function addToHistory(query) {
    searchStore.addToHistory(query)
    resetAll()
}

// Произвести поиск из истории поиска
function searchFromHistory(query) {
    searchQuery.value = query
    checkInputLength()
}

function removeFromHistory(query) {
    searchStore.removeFromHistory(query)
}

// Функция для очистки толь поля ввода поиска
function clearSearchInput() {
    searchQuery.value = ''
}

watch(searchQuery, (newValue, oldValue) => {
    // Отменяем предыдущий debounceTimeout при каждом изменении значения
    clearTimeout(debounceTimeout)

    if (newValue.length >= 3) {
        // Задаем задержку для выполнения поискового запроса
        debounceTimeout = setTimeout(() => {
            searchStore.getResults(searchQuery.value)
        }, 300)
    } else if (newValue.length === 0) {
        clearSearchInput() // Очищаем результаты поиска, если поле ввода пустое
    }
})
</script>

<template>
    <div class="search-backdrop"></div>
    <div :class="['search-wrap', { active: isSearchInputFilled }]">
        <div
            :class="['search-input__wrap d-flex a-center pos-rel icon-24 lapS-icon-18 border-radius-12 bg-color-gray200 w-100 gap-12', { focus: isSearchInputFocused }]"
            @click="searchInputFocusHandler"
        >
            <svg class="search-input__icon">
                <use xlink:href="/sprite.svg#sprite--search"></use>
            </svg>
            <input
                type="text"
                :placeholder="isMobile ? appConfig.search.mobile : priceFormat(productsCount) + ' ' + productsCountDeclension + ' ' + appConfig.search.desktop"
                :class="['input-search d-flex flex-1', { filled: isInputFilled }]"
                autofocus
                v-model="searchQuery"
                @input="checkInputLength"
            >
            <div :class="['search-input__control d-flex f-row a-center gap-10 pos-abs r-16', { active: isInputFilled }]">
                <button
                    type="button"
                    :class="['search-input__clear', { active: isInputFilled }]"
                    @click="resetAll"
                >
                    <svg>
                        <use xlink:href="/sprite.svg#sprite--clear-search"></use>
                    </svg>
                </button>
            </div>
            <div :class="['search-input__city', { disabled: isInputFilled }]">
                <commonSelectCity />
            </div>
        </div>
        <div class="search-popup__wrap bg-color-none p-0">
            <div class="search-popup__results d-flex f-row mob-f-column bg-color-gray200 w-100 gap-16 pt-16 pl-16 pr-16 mob-p-12 mt-12">
                <commonLoader v-if="searchStore.searchLoader" />
                <template v-else>
                    <div
                        v-if="searchStore.categories.length !== 0 || searchStore.products.length !== 0 || searchStore.synonyms.length !== 0 || searchStore.priceCategories.length !== 0"
                        class="d-flex f-row tabL-f-column w-100 h-100"
                    >
                        <div
                            v-if="searchStore.categories.length !== 0 || searchStore.searchHistory.length !== 0 || searchStore.priceCategories.length !== 0"
                            class="search-popup__results_column d-flex f-column gap-16 w-100"
                        >
                            <CommonSearchHistory 
                                :searchQuery="searchQuery" 
                                :searchStore="searchStore" 
                                @searchFromHistory="searchFromHistory" 
                                @removeFromHistory="removeFromHistory" 
                            />
                            <CommonSearchCategories 
                                :searchQuery="searchQuery" 
                                :searchStore="searchStore" 
                                @addToHistory="addToHistory" 
                            />
                        </div>
                        <div
                            v-if="searchStore.products.length !== 0 || searchStore.synonyms.length !== 0"
                            :class="['search-popup__results_column w-100', { column_scrolled: searchStore.products.length > 5 }]"
                        >
                            <CommonSearchProducts 
                                :searchQuery="searchQuery" 
                                :searchStore="searchStore" 
                                @addToHistory="addToHistory" 
                            />
                        </div>
                    </div>
                    <div
                        v-if="searchStore.categories.length === 0 && searchStore.products.length === 0 && searchStore.synonyms.length === 0 && searchStore.priceCategories.length === 0"
                        class="search-popup__results_empty d-flex f-column a-center j-center w-100"
                    >
                        <span class="text-m fw-600">По вашему запросу ничего не найдено</span>
                        <template v-if="searchStore.searchHistory.length !== 0">
                            <span class="text-m fw-600 mb-12">Можете использовать историю ваших запросов:</span>
                            <div class="search-empty__history w-100">
                                <CommonSearchHistory 
                                    :searchQuery="searchQuery" 
                                    :searchStore="searchStore" 
                                    :scrolled="6"
                                    @searchFromHistory="searchFromHistory" 
                                    @removeFromHistory="removeFromHistory" 
                                />
                            </div>
                        </template>
                    </div>
                </template>
            </div>
            <CommonSearchBottom />
        </div>
    </div>
</template>


<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

.highlight {
    background-color: yellow;
}

.search-backdrop {
    background: rgba(0, 0, 0, 0.8);
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    visibility: hidden;
    z-index: 1;
    overflow: hidden;
    transition: $animation-slow;

    @media screen and (max-width: $mobile) {
        background: $gray200;
    }
}

.search-opened {
    .search-backdrop {
        opacity: 1;
        visibility: visible;
        z-index: 300;
        transition: $animation-slow;
        transition-delay: .45s;
    }
}

.search-empty__history {
    opacity: 1;
    transition: $animation-slow;
    transition-delay: .45s;
    max-width: 400px;
    .search-popup__title {
        display: none;
    }
    .column_scrolled {
        .search-popup__results_history_items {
            @media screen and (min-width: $mobile) {
                height: 240px;
                overflow-y: scroll;
            }
        }
    }
}
</style>