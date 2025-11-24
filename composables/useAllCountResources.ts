export interface resourcesResponse {
    products: Number,
    categories: Number,
    vendors: Number,
}
  
export const productsCount: Ref<Number> = ref(0)
export const categoriesCount: Ref<Number> = ref(0)
export const vendorsCount: Ref<Number> = ref(1024)

// Загрузка категорий для меню из API
export const getAllCountResources = async (): Promise<void> => {
    try {
        const { data: allCountResourcesResponse } = await useAsyncData<resourcesResponse>(
            'allCountResourcesResponse', 
            async () => {
                const allCountResourcesData = $fetch<resourcesResponse>(`/api/fetch/city?path=all_count_resources`)
                return allCountResourcesData
            }
        )
        if (allCountResourcesResponse.value) {
            productsCount.value = allCountResourcesResponse.value.products
            categoriesCount.value = allCountResourcesResponse.value.categories
        } 
    } catch (error) {
        console.error('Ошибка при загрузке количества товаров и категорий из API:', error)
    }
}