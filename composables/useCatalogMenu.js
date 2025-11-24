// Массив категорий для меню из API
export const categoriesResults = ref([])

// Загрузка категорий для меню из API
export const getCategoriesMenu = async () => {
    try {
        const { data: menuCatalogResponse } = await useAsyncData(
            'menuCatalogResponse', 
            async () => {
                const menuCatalogData = $fetch(`/api/fetch/city?path=catalog`)
                return menuCatalogData
            }
        )
        categoriesResults.value = menuCatalogResponse.value.categories
    } catch (error) {
        console.error('Ошибка при загрузке меню категорий из API:', error)
    }
}

// Открытие меню каталога
export const isCatalogOpen = ref(false)
export const toggleOpenCatalog = (location = null) => {
    isCatalogOpen.value = !isCatalogOpen.value
    if (isCatalogOpen.value === true) {
        if (location === 'main') {
            document.body.classList.add('catalog-opened__main')
        } else {
            document.body.classList.add('catalog-opened')
        }
    } else {
        document.body.classList.remove('catalog-opened')
        document.body.classList.remove('catalog-opened__main')
    }
}

// Закрытие меню каталога
export const catalogClose = () => {
    isCatalogOpen.value = false
    document.body.classList.remove('catalog-opened')
    document.body.classList.remove('catalog-opened__main')
}

// Отображение подкатегорий при ховере
export const activeCategory = ref(null)
export const activeLoadCategory = ref(0)
export const showCategory = (categoryId) => {
    activeLoadCategory.value = null
    activeCategory.value = categoryId
}