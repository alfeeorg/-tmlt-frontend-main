// Константы минимальной цены для категорий, дефолтная и для спец категорий
export default defineNuxtPlugin({
    name: 'minPriceData',
    parallel: true,
    async setup (nuxtApp) {
        const config = useRuntimeConfig()

        const specialCategoryArray = ref(),
            defaultMinPrice = ref(2990),
            specialMinPrice = ref(39990)
            
        // Устанавливаем специальные категории на основе активного города
        if (config.public.active_domain_clear === 'tmlt.ru') {
            specialCategoryArray.value = [ 864, 865, 866, 1581, 1582, 1583 ]
        } else if (config.public.active_domain_clear === 'spb.tmlt.ru') {
            specialCategoryArray.value = [ 63, 64, 65, 604, 605, 606 ]
        } else {
            specialCategoryArray.value = [ 864, 865, 866, 1581, 1582, 1583 ]
        }


        return {
            provide: {
                minPriceData: { specialCategoryArray, defaultMinPrice, specialMinPrice },
            }
        }
    },
    hooks: {
        'app:created'() {
            const nuxtApp = useNuxtApp()
        }
    },
})