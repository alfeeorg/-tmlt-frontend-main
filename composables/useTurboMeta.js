// Дополнительная информация для RSS яндекс турбо-страниц
const config = useRuntimeConfig()
export const domain = config.public.active_domain_full
export const domainClear = config.public.active_domain_clear

// Информация для rssObject.rss.channel
export const rssChannelInfo = {
    title: { _cdata: 'Титан Монолит' },
    link: config.public.active_domain_full,
    description: { _cdata: 'Описание канала' },
    language: 'ru',
}
// Меню для RSS яндекс турбо-страниц
export const rssMenuItems = [
    { link: '/', text: 'Главная' },
    { link: config.public.active_domain_full + 'catalog/', text: 'Каталог' },
    { link: config.public.active_domain_full + 'dostavka-i-oplata/', text: 'Доставка и оплата' },
    { link: config.public.active_domain_full + 'o-kompanii/', text: 'О компании' },
    { link: config.public.active_domain_full + 'kontakty/', text: 'Контакты' },
    { link: config.public.active_domain_full + 'prices/', text: 'Цены' },
    { link: config.public.active_domain_full + 'postavshhikam/', text: 'Поставщикам' },
]