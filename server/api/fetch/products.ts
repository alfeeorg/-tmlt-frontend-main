import { H3Event } from 'h3'

interface ProductsRequestBody {
    type: string
    slug: string
    startIndex: number
    limit: number
    fromFactory: number
    sortBy: string
}

export default defineEventHandler(async (event: H3Event) => {
    const config = useRuntimeConfig()
    const body: ProductsRequestBody = await readBody(event)
    const type = body.type === 'brand' ? 'brand' : 'category'
    try {
        const response = await $fetch(`${config.public.api_url_city}/${type}_products/${body.slug}?start=${body.startIndex}&limit=${body.limit}&from_factory=${body.fromFactory}&orderBy=${body.sortBy}`, {
            headers: {
                Authorization: config.api_token
            }
        })
        return response
    } catch (error) {
        throw createError({ statusCode: 404, message: `Ошибка при запросе товаров в категории: /${body.slug ? '/' + body.slug : ''}`, fatal: true })
    }
})