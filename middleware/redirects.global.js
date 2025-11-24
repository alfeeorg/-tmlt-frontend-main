// Редиректы и добавление / в конец ссылки
export default defineNuxtRouteMiddleware(async (to, from) => {
    // Проверяем, является ли запрашиваемый маршрут главной страницей, если является, не выполняем код который после проверки
    if (to.path === '/') {
        if (to.path !== '/' && !to.path.endsWith('/')) {
            const { path, query, hash } = to
            const nextRoute = { path: path + '/', query, hash }
            return navigateTo(nextRoute, { redirectCode: 301 })
        }
        return
    }

    // Запрос правил редиректов из api
    const clearPath = to.path.replace(/^\/(category|product|prices)\//, '').replace(/^\/|\/$/g, '') // Чистим ссылку от первого и последнего слеша и /category/ или /product/ в начале для передачи в параметре url в useFetch (фикс из-за особенностей api)
    const fullPath = to.path.split('/')
    const type = fullPath[1] // Чистим ссылку от всего кроме category или product для передачи type в useFetch
    const changeCityStatus = to.href.includes('change_city')
 
    // Запрашиваем редиректы через серверную API
    const { data: redirectsResponse } = await useAsyncData(
        'redirectsResponse', 
        async () => {
            const redirectsData = await $fetch('/api/fetch/redirects', {
                method: "POST",
                body: {
                    url: clearPath,
                    type,
                    changeCityStatus
                }
            })
            return redirectsData
        }
    )
    
    // Дефолтные правила редиректов
    const defaultRouteRules = [
        { from: '/sitemap.xml', to: '/sitemap_index.xml' },
        { from: '/sitemap.xml/', to: '/sitemap_index.xml' },
        { from: '/product/', to: '/' },
        { from: '/category/', to: '/' },
        { from: '/brand/', to: '/' },
    ]

    // Проверяем наличие ответа с from и to в redirectsResponse
    if (redirectsResponse.value?.from && redirectsResponse.value?.to) {
        // Добавляем правила редиректа в defaultRouteRules если они существуют в redirectsResponse
        defaultRouteRules.push({ 
            from: redirectsResponse.value.from + "/",
            to: redirectsResponse.value.to + "/"
        })
    }

    // Перебираем все редиректы в defaultRouteRules
    for (const redirect of defaultRouteRules) {
        // Выполняем если ссылка текущей страницы совпадает со ссылкой из правил
        if (to.path === redirect.from) {
            // Выполняем если from не совпадает с to (фикс из-за особенностей api)
            if(redirect.from !== redirect.to) {
                return navigateTo(redirect.to, { redirectCode: 301 })
            }
        }
    }

    // Добавляем / в конец всех ссылок, кроме главной, ссылок где есть / в конце и ссылок с параметрами "?" 
    if ( to.path !== '/' && !to.path.endsWith('/') && !to.fullPath.includes('?')) {
        const { path, query, hash } = to
        const nextRoute = { path: path + '/', query, hash }
        return navigateTo(nextRoute, { redirectCode: 301 })
    }
})