export default defineNuxtRouteMiddleware((to) => {
    // Проверяем, существует ли маршрут
    const pageExists = to.matched.length > 0

    // Если не существует, вызываем ошибку с кодом 404
    if (!pageExists) {
        throw createError({ statusCode: 404, message: `Такой страницы не существует: ${to.fullPath}`, fatal: true })
    }
})