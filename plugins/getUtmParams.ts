export default defineNuxtPlugin({
    name: 'getUtmParams',
    parallel: true,
    async setup (nuxtApp) {
        const utmParams = ref<Object | any>({})

        // Получение параметров utm
        const paramsQuery = useRoute().query
        utmParams.value = paramsQuery

        return {
            provide: {
                utmParams: utmParams,
            }
        }
    },
    hooks: {
        'app:created'() {
            const nuxtApp = useNuxtApp()
        }
    },
})