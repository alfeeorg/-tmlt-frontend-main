export const useProducts = (props, parentLimit, firstLoadedProducts, totalResponse, totalFactory, apiType) => {
    const slug = useRoute().params.slug
    const config = useRuntimeConfig()

    const productsContainer = ref(null)
    const products = ref(firstLoadedProducts || [])
    const productsTotalResponse = ref(totalResponse || null)
    const productsTotalFactory = ref(totalFactory)

    const startIndex = ref(totalResponse ? totalResponse : parentLimit)
    const limit = ref(parentLimit)
    const currentPage = ref(1)
    const totalItems = ref(props.category?.all_product_count || props.brand?.all_product_count)
    const totalPages = computed(() => Math.ceil(totalItems.value / limit.value))
    const hasMoreItems = ref(totalResponse < totalItems.value)
    const isLoading = ref(false)
    const skeletonItems = ref(products.value.length)
    
    // Сброс всего до начала
    const resetAll = async () => {
        startIndex.value = 0
        currentPage.value = 1
        products.value = []
        hasMoreItems.value = true
        isLoading.value = false
        await loadProducts()
    }
    
    // Фильтрация по статусу "С завода"
    const fromFactory = ref(0)
    const sortFromFactory = async () => {
        fromFactory.value = fromFactory.value === 0 ? 1 : 0
        if (fromFactory.value === 1) {
            totalItems.value = productsTotalFactory.value
        } else {
            totalItems.value = props.category?.all_product_count || props.brand?.all_product_count
        }
        await resetAll()
    }

    // Сортировка товаров
    const sortBy = ref('default')
    const sortedVariants = [
        { name: 'По умолчанию', value: 'default' },
        { name: 'Сначала дешевле', value: 'priceAsc' },
        { name: 'Сначала дороже', value: 'priceDesc' }
    ]
    const changeSort = (value) => {
        sortBy.value = value
        resetAll()
    }

    // Загрузка товаров
    const loadProducts = async () => {
        if (isLoading.value || !hasMoreItems.value) return
        isLoading.value = true

        try {
            const response = await $fetch('/api/fetch/products', {
                method: 'POST',
                body: {
                    type: apiType === 'brand' ? 'brand' : 'category',
                    slug: slug,
                    startIndex: startIndex.value,
                    limit: limit.value,
                    fromFactory: fromFactory.value,
                    sortBy: sortBy.value
                }
            })
            const data = response

            if (data.products && data.meta.total > 0) {
                products.value = [...products.value, ...data.products]
                productsTotalResponse.value = data.meta.total
                startIndex.value += data.products.length
                skeletonItems.value = products.value.length
            } else {
                hasMoreItems.value = false
            }

            if (productsTotalResponse < limit.value) {
                hasMoreItems.value = false
            }
        } catch (error) {
            console.error("Ошибка загрузки товаров:", error)
        } finally {
            isLoading.value = false
        }
    }

    // Функционал для "Загрузить ещё"
    const loadMore = async () => {
        if (!hasMoreItems.value) return
        await loadProducts()
        currentPage.value += 1
    }

    // Функционал для пагинации по страницам
    const changePage = async (page) => {
        if (page < 1 || page > totalPages.value) return
        productsContainer.value.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
        startIndex.value = (page - 1) * limit.value
        products.value = []
        await loadProducts()
        currentPage.value = page
    }

    // Следующая страница
    const nextPage = async () => {
        if (currentPage.value >= totalPages.value) return
        productsContainer.value.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
        currentPage.value += 1
        startIndex.value = (currentPage.value - 1) * limit.value
        products.value = []
        await loadProducts()
    }

    // Предыдущая страница
    const prevPage = async () => {
        if (currentPage.value <= 1) return
        productsContainer.value.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
        currentPage.value -= 1
        startIndex.value = (currentPage.value - 1) * limit.value
        products.value = []
        await loadProducts()
    }

    // Изменение вида списка товаров
    const activeView = ref('view-table')
    const views = [
        { id: 'view-table', name: 'Таблица', icon: 'view-table' },
        { id: 'view-list', name: 'Список', icon: 'view-list' },
        { id: 'view-grid', name: 'Сетка', icon: 'view-grid' },
    ]
    const changeView = (viewId) => {
        activeView.value = viewId
    }

    return {
        productsContainer,
        products,
        currentPage,
        totalItems,
        totalPages,
        sortBy,
        sortedVariants,
        activeView,
        views,
        productsTotalFactory,
        fromFactory,
        isLoading,
        skeletonItems,
        loadProducts,
        loadMore,
        changePage,
        nextPage,
        prevPage,
        changeSort,
        changeView,
        sortFromFactory
    }
}