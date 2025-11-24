export const isBot = () => {
    // Получаем User-Agent из заголовка запроса
    const userAgent = useRequestHeaders()['user-agent'] || ''
    // Проверка на бота Google или Yandex
    return /Googlebot|YandexBot/i.test(userAgent)
}