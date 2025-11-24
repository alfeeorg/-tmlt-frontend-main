import { H3Event } from 'h3'

export default defineEventHandler(async (event: H3Event) => {
    const config = useRuntimeConfig()
    

    // Формируем конечный URL для запроса к API
    let apiUrl = `${config.public.api_url_city}/city`

    try {
        // Выполняем запрос к API
        const response = await $fetch(apiUrl, {
            headers: {
                Authorization: config.api_token
            }
        })
        return response
    } catch (error) {
        throw createError({ statusCode: 404, message: `Ошибка при получении контактов`, fatal: true })
    }
})