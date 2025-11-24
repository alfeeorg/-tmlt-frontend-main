import { formatDate } from '~/composables/formateDate'
import { escapeXmlChars } from '~/composables/escapeXmlChars'
import fs from 'fs/promises'
import path from 'path'

const config = useRuntimeConfig()
const domain = config.public.active_domain_full
const sitemaps = [] // Массив для хранения имен сгенерированных файлов

// Функция для получения всех статических страниц
async function fetchStaticPages(fetchUrl) {
    return await $fetch(`/api/fetch/city?path=${fetchUrl}`)
}

// Функция для получения всех ресурсов по ссылке
async function fetchResources(fetchUrl, offset, limit) {
    return await $fetch(`/api/fetch/city?path=${fetchUrl}&params=offset=${offset};limit=${limit}`)
}

// Функция для получения всех статических страниц и сохранения их в один файл
async function loadAndSaveStaticPages(fetchUrl, folderPath, sitemapName) {
    const resources = await fetchStaticPages(fetchUrl)

    const sitemapFilePath = path.resolve(`${folderPath}/${sitemapName}.xml`)
    await saveResourcesToXMLFile(resources, sitemapFilePath, null)

    // Добавляем файл в массив sitemaps
    sitemaps.push(`${sitemapName}.xml`)
    console.log(`Сохранён файл: ${sitemapFilePath} с ${resources.length} статическими страницами.`)
}

// Функция для сохранения ресурсов в XML файл
async function saveResourcesToXMLFile(resources, filePath, subUrl) {
    // Генерация XML-строк для каждого ресурса
    const xmlData = resources.map(resource => {
        // Формируем строку для изображений
        const imagesXml = resource.image?.url
            ? `
                <image:image>
                    <image:loc>${ resource.image.url ? resource.image.url : '/tmlt-plug.png' }</image:loc>
                    <image:caption>${ escapeXmlChars(resource.image.alt) }</image:caption>
                    <image:title>${ escapeXmlChars(resource.image.title) }</image:title>
                </image:image>
            `
            : ''

        // const modifiedUrl = resource.url.replace(/\/?index$/, '')
        const modifiedUrl = resource.url === 'index' ? '' : resource.url + '/'


        return `
            <url>
                <loc>${domain}${subUrl ? subUrl + '/' : ''}${modifiedUrl}</loc>
                <lastmod>${formatDate(new Date(resource.updated_at))}</lastmod>
                ${imagesXml}
            </url>
        `
    }).join('\n')

    const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<?xml-stylesheet type="text/xsl" href="/sitemap-style.xsl"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ` +
        `xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${xmlData}\n</urlset>`

    // Записываем файл для текущей страницы
    await fs.writeFile(filePath, xmlContent, { flag: 'w' })
}


// Функция для генерации итогового файла sitemap.xml
async function generateSitemapIndex(sitemaps, folderPath) {
    const sitemapIndexData = sitemaps.map(sitemap => `
        <sitemap>
            <loc>${domain}${sitemap}</loc>
            <lastmod>${formatDate(new Date())}</lastmod>
        </sitemap>
    `).join('\n')

    const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<?xml-stylesheet type="text/xsl" href="/sitemap-style-index.xsl"?>\n` +
        `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapIndexData}\n</sitemapindex>`

    const sitemapIndexPath = path.resolve(`${folderPath}/sitemap_index.xml`)
    await fs.writeFile(sitemapIndexPath, xmlContent, { flag: 'w' })
}

// Основная функция для загрузки данных и сохранения их в файлы
async function loadAndSaveResources(fetchUrl, folderPath, sitemapName, subUrl) {
    const limit = 500
    let offset = 0
    let page = 1 // Начинаем с первой страницы

    while (true) {
        // Получаем партию товаров с API
        const resources = await fetchResources(fetchUrl, offset, limit)

        if (resources.length === 0) break // Если больше нет ресурсов, прерываем цикл

        const sitemapFilePath = path.resolve(`${folderPath}/${sitemapName}-${page}.xml`)
        sitemaps.push(`${sitemapName}-${page}.xml`) // Добавляем имя файла в массив

        // Сохраняем текущий набор товаров в файл
        await saveResourcesToXMLFile(resources, sitemapFilePath, subUrl)

        console.log(`Сохранён файл: ${folderPath}/${sitemapName}-${page}.xml с ${resources.length} ресурсами.`)

        // Увеличиваем отступ и номер страницы
        offset += limit
        page++
    }
}

const statuses = []
function progressStatus (status) {
    statuses.push(status)
    console.log(status)
}

export default async function runAllProcesses() {

    try {
        progressStatus('Шаг 1: Загрузка страниц из API...')
        await loadAndSaveStaticPages('sitemap_static', './public', 'sitemap-pages')
        progressStatus('Шаг 1: Завершён')

        progressStatus('Шаг 2: Загрузка прайсов из API...')
        await loadAndSaveResources('sitemap_price_categories', './public', 'sitemap-prices', 'prices')
        progressStatus('Шаг 2: Завершён')

        progressStatus('Шаг 3: Загрузка категорий из API...')
        await loadAndSaveResources('sitemap_categories', './public', 'sitemap-categories', 'category')
        progressStatus('Шаг 3: Завершён')

        progressStatus('Шаг 4: Загрузка товаров из API...')
        await loadAndSaveResources('sitemap_products', './public', 'sitemap-products', 'product')
        progressStatus('Шаг 4: Завершён')

        progressStatus('Шаг 5: Генерация итогового sitemap_index.xml...')
        await generateSitemapIndex(sitemaps, './public')
        progressStatus('Шаг 5: Завершён')

        progressStatus('Все процессы успешно завершены, карта сайта сгенерирована')
    } catch (error) {
        progressStatus('Ошибка в процессе выполнения: ' + error)
    }

    return statuses
}