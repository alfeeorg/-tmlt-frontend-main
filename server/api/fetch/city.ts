import { H3Event } from 'h3'

interface QueryParams {
    path?: string,
    slug?: string,
    params?: string
}

export default defineEventHandler(async (event: H3Event) => {
    const { path, slug, params} = getQuery(event) as QueryParams // получаем path и slug из query-параметров
    const config = useRuntimeConfig()

    if (!path) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Требуется указать path'
        })
    }

    // Формируем конечный URL для запроса к API
    let apiUrl = `${config.public.api_url_city}/${path}`

    // Если передан slug, добавляем его в URL
    if (slug) {
        apiUrl += `/${slug}`
    }

    // Если переданы параметры, добавляем их в URL и модифицируем (передавать в ссылке в виде &params=offset=0;limit=2)
    if (params) {
        const modifiedParams = params.replace(/\;/g, '&')
        apiUrl += `?${modifiedParams}`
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
        console.log(error)
        throw createError({ statusCode: 404, message: `Такой страницы не существует: ${slug ? '/' + slug : ''}`, fatal: true })
    }
})