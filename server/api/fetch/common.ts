import { H3Event } from 'h3'

interface QueryParams {
    path?: string,
    param?: string
}

export default defineEventHandler(async (event: H3Event) => {
    const { path, param } = getQuery(event) as QueryParams // получаем slug и param из query-параметров
    const config = useRuntimeConfig()

    if (!path) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Требуется указать path',
        })
    }

    // Формируем конечный URL для запроса к API
    let apiUrl = `${config.public.api_url_common}/api/${path}`
    
    // Если передан param, добавляем его в URL
    if (param) {
        apiUrl += `?${param}`
    }

    try {
        // Выполняем запрос к API
        const response = await $fetch(apiUrl, {
            headers: {
                Authorization: config.api_token
            }
        })
        return response
    } catch (error) {
        throw createError({ statusCode: 404, message: `Произошла ошибка при запросе к: ${ apiUrl }`, fatal: true })
    }
})