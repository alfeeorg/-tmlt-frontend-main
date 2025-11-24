import { H3Event } from 'h3'

// Определяем интерфейс для тела запроса
interface RedirectRequestBody {
    url: string
    type: string | null
    changeCityStatus: boolean
}

// Определяем интерфейс для ответа от API
interface RedirectResponse {
    from: string
    to: string
}

export default defineEventHandler(async (event: H3Event) => {
    const config = useRuntimeConfig()

    // Извлекаем параметры из тела запроса и типизируем их
    const { url, type, changeCityStatus }: RedirectRequestBody = await readBody<RedirectRequestBody>(event)

    // Логика проверки типа
    const validType = (type === 'category' || type === 'product' || type === 'prices') ? type : null

    // Типизируем ответ от API
    const response: RedirectResponse = await $fetch<RedirectResponse>(`${config.public.api_url_city}/redirect_post`, {
        method: "POST",
        baseURL: config.public.api_url_city,
        body: {
            url,
            type: validType,
            changeCity: changeCityStatus
        },
        headers: {
            Authorization: config.api_token
        }
    })
    
    return response
})