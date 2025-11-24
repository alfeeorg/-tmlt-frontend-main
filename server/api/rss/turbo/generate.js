import { statuses, setStatus, clearStatuses } from '~/composables/useTurboUtils'
import { rssChannelInfo } from '~/composables/useTurboMeta'
import { createRssItem } from '~/composables/useTurboTemplates'
import { currentDateTime } from '~/composables/currentDate'
import xmlJs from 'xml-js'
import fs from 'fs/promises'
import path from 'path'

/* 
    Выгрузка данных из API и формирование файлов на основе ресурсов
    ==================================================================================================================================================== 
*/
async function fetchResources(fetchUrl, { offset, limit = 1000, exclude } = {}) {
    let url = `/api/fetch/city?path=${fetchUrl}&params=`
    const params = []
    if (offset !== undefined || offset !== null) {
        params.push(`offset=${offset}`)
    }
    if (limit !== undefined || limit !== null) {
        params.push(`limit=${limit}`)
    }
    if (exclude) {
        params.push(`exclude=${exclude.join(',')}`)
    }
    url += params.join(';')
    return await $fetch(url)
}

async function saveResourcesToJSONFileFull(data, filePath) {
    const formattedData = JSON.stringify(data, null, 2) // Преобразуем данные в форматированный JSON
    await fs.writeFile(filePath, formattedData) // Записываем в файл
}
// Функция для записи данных ресурса в файл, с добавлением открывающей и закрывающей скобки
async function saveResourcesToJSONFileSingle(data, filePath) {
    const formattedData = JSON.stringify(data, null, 2) // Форматируем данные как JSON с отступами 
    await fs.writeFile(filePath, `[\n${formattedData}\n]`) // Добавляем открывающую и закрывающую скобки массива
}
// Функция для записи ресурсов в файл с добавлением открывающей скобки и запятых
async function saveResourcesToJSONFileBatch(resources, filePath, isFirstBatch) {
    const data = resources.map(resource => JSON.stringify(resource)).join(',\n')
    if (isFirstBatch) {
        await fs.writeFile(filePath, `[\n${data}`, { flag: 'a' }) // Если это первый пакет, начинаем с открывающей скобки
    } else {
        await fs.writeFile(filePath, `,\n${data}`, { flag: 'a' }) // Иначе добавляем запятую и новый пакет данных
    }
}
// Функция для записи отдельного ресурса в файл
async function saveResourcesToJSONFileIndividual(resource, folderPath, fileName, fileFormat, index) {
    const filePath = path.resolve(`${folderPath}/${fileName}-${index}.${fileFormat}`)
    const data = JSON.stringify(resource, null, 2)
    await fs.writeFile(filePath, data)
    return filePath
}

// Функция для загрузки данных и сохранения их в файлы
async function loadAndSaveResources(type = 'file-batch', fetchUrl, folderPath, fileName, fileFormat, limit, exclude) {
    let offset = 0 // Отступ
    let isFirstBatch = true // Первый пакет
    if (type === 'file-batch') {
        while (true) {
            const fullFilePath = path.resolve(`${folderPath}/${fileName}.${fileFormat}`) // Очищаем существующий файл перед началом записи
            await fs.writeFile(fullFilePath, '')
            const resources = await fetchResources(fetchUrl, {offset, limit, exclude}) // Получаем партию ресурсов с API
            if (resources.length === 0) break // Если больше нет ресурсов, прерываем цикл
            if (fileFormat === 'json') {
                await saveResourcesToJSONFileBatch(resources, fullFilePath, isFirstBatch) // Сохраняем текущий набор ресурсов в файл
            }
            isFirstBatch = false // После первого пакета снимаем флаг
            console.log(`Сохранён файл: ${fullFilePath} с ${resources.length} ресурсами.`) // Выводим сообщение о сохранении файла
            offset += limit // Увеличиваем отступ, пока не закончатся ресурсы для получения
        }
        await fs.writeFile(fullFilePath, '\n]', { flag: 'a' }) // Закрываем массив
    }
    else if (type === 'files-batch-pages') {
        let page = 1 // Страница
        while (true) {
            const resources = await fetchResources(fetchUrl, {offset, limit, exclude}) // Получаем партию товаров с API
            if (resources.length === 0) break // Если больше нет ресурсов, прерываем цикл
            const fullFilePath = path.resolve(`${folderPath}/${fileName}-${page}.${fileFormat}`) // Формируем путь к файлу
            await fs.writeFile(fullFilePath, '') // Очищаем существующий файл перед началом записи
            isFirstBatch = true
            if (fileFormat === 'json') {
                await saveResourcesToJSONFileBatch(resources, fullFilePath, isFirstBatch) // Сохраняем текущий набор ресурсов в файл
            }
            isFirstBatch = false // После первого пакета снимаем флаг
            await fs.writeFile(fullFilePath, '\n]', { flag: 'a' }) // Закрываем массив
            console.log(`Сохранён файл: ${fullFilePath} с ${resources.length} ресурсами.`)
            offset += limit // Увеличиваем отступ
            page++ // Увеличиваем номер страницы
        }
    }
    else if (type === 'file-full') {
        const fullFilePath = path.resolve(`${folderPath}/${fileName}.${fileFormat}`) // Формируем путь к файлу
        await fs.writeFile(fullFilePath, '') // Очищаем существующий файл перед началом записи
        const resources = await fetchResources(fetchUrl, {offset, limit, exclude})
        if (fileFormat === 'json') {
            await saveResourcesToJSONFileFull(resources, fullFilePath) // Сохраняем текущий набор ресурсов в файл
        }
        console.log(`Сохранён файл: ${folderPath}/${fileName}.${fileFormat}`) // Выводим сообщение о сохранении файла
    }
    else if (type === 'file-single') {
        const fullFilePath = path.resolve(`${folderPath}/${fileName}.${fileFormat}`) // Формируем путь к файлу
        await fs.writeFile(fullFilePath, '') // Очищаем существующий файл перед началом записи
        const resources = await fetchResources(fetchUrl)
        if (fileFormat === 'json') {
            await saveResourcesToJSONFileSingle(resources, fullFilePath) // Сохраняем текущий набор ресурсов в файл
        }
        console.log(`Сохранён файл: ${folderPath}/${fileName}.${fileFormat}`) // Выводим сообщение о сохранении файла
    }
    else if (type === 'file-individual') {
        let savedFiles = [] // Список путей к сохранённым файлам
        while (true) {
            const resources = await fetchResources(fetchUrl, {offset, limit, exclude}) // Получаем партию ресурсов с API
            if (resources.length === 0) break // Если больше нет ресурсов, прерываем цикл
            for (let i = 0; i < resources.length; i++) {
                const filePath = await saveResourcesToJSONFileIndividual(resources[i], folderPath, fileName, fileFormat, offset + i) // Сохраняем каждый ресурс в отдельный файл
                savedFiles.push(filePath) // Добавляем путь файла в массив
            }
            console.log(`Сохранён файл: ${folderPath}/${fileName }-${offset}.${fileFormat}`) // Выводим сообщение о количестве сохранённых файлов в текущей партии
            offset += limit // Увеличиваем отступ, пока не закончатся ресурсы для получения
        }
        return savedFiles // Возвращаем массив путей к сохранённым файлам
    }
    else {
        console.log('Неизвестный тип загрузки ресурсов')
        console.error('Неизвестный тип загрузки ресурсов')
    }
}

/* 
Формирование xml фидов для турбостраниц на основе файлов с данными 
==================================================================================================================================================== 
*/
// Чтение JSON файлов из указанной папки
async function readJsonFiles(folderPath) {
    const files = await fs.readdir(folderPath)
    const jsonFiles = files.filter(file => path.extname(file) === '.json')
    let data = []
    for (const file of jsonFiles) {
        const filePath = path.resolve(folderPath, file)
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const fileData = JSON.parse(fileContent)
        data = data.concat(fileData)
    }
    return data
}

// Генерация и сохранение XML-фида на основе JSON данных из указанной директории
async function generateRssXml(inputFolderPath, outputFileFolder, outputFileName, type) {
    const rssObject = {
        _declaration: {
            _attributes: { 
                version: '1.0', 
                encoding: 'UTF-8' 
            }
        },
        rss: {
            _attributes: {
                'xmlns:yandex': 'http://news.yandex.ru',
                'xmlns:media': 'http://search.yahoo.com/mrss/',
                'xmlns:turbo': 'http://turbo.yandex.ru',
                version: '2.0'
            },
            channel: {
                ...rssChannelInfo,
                item: []
            }
        }
    }
    const data = await readJsonFiles(inputFolderPath) // Загрузка данных из JSON файлов
    data.forEach(item => {
        rssObject.rss.channel.item.push(createRssItem(item, type))
    })
    const fullFilePath = path.resolve(`${outputFileFolder}/${outputFileName}.xml`)
    const xmlContent = xmlJs.js2xml(rssObject, { compact: true, spaces: 4 })
    await fs.writeFile(fullFilePath, xmlContent, 'utf-8')
    console.log(`Фид XML сохранён по пути ${outputFileFolder}/${outputFileName}.xml`)
}

async function generateRssXmlForBatchedFiles(inputFolderPath, outputFileFolder, type) {
    const files = await fs.readdir(inputFolderPath) // Получаем список всех файлов в директории
    const jsonFiles = files.filter(file => path.extname(file) === '.json') // Отфильтровываем файлы по расширению .json
    for (const file of jsonFiles) {
        const fileName = path.basename(file, '.json') // Получаем полное имя файла без расширения для использования в выходном имени
        const rssObject = {
            _declaration: {
                _attributes: { 
                    version: '1.0', 
                    encoding: 'UTF-8' 
                }
            },
            rss: {
                _attributes: {
                    'xmlns:yandex': 'http://news.yandex.ru',
                    'xmlns:media': 'http://search.yahoo.com/mrss/',
                    'xmlns:turbo': 'http://turbo.yandex.ru',
                    version: '2.0'
                },
                channel: {
                    ...rssChannelInfo,
                    item: []
                }
            }
        }
        const filePath = path.resolve(inputFolderPath, file)
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const data = JSON.parse(fileContent)
        if (type === 'product') {
            data.forEach(item => {
                rssObject.rss.channel.item.push(createRssItem(item, type))
            })
        } else if (type === 'category') {
            rssObject.rss.channel.item.push(createRssItem(data, type))
        } else {
            console.error('Неизвестный тип файла для генерации RSS-фида: ' + type)
        }
        const xmlContent = xmlJs.js2xml(rssObject, { compact: true, spaces: 4 }) // Преобразуем RSS объект в XML
        const fullOutputFilePath = path.resolve(`${outputFileFolder}/${fileName}.xml`)
        await fs.writeFile(fullOutputFilePath, xmlContent, 'utf-8')
        console.log(`Фид XML для ${fileName} сохранён по пути ${fullOutputFilePath}`)
    }
}
/* 
Постепенное выполнение всех этапов выгрузки, формирования и отправки фидов турбостраниц в Яндекс
==================================================================================================================================================== 
*/
export default async function runAllGenerateProcesses() {
    try {
        setStatus(`Время начала: ${ currentDateTime() }`)

        setStatus('Шаг 1: Загрузка главной страницы из API...')
        await loadAndSaveResources('file-single', 'main', './.data/rss/unprocessed/index', 'index', 'json')

        setStatus('Шаг 2: Загрузка страницы каталога из API...')
        await loadAndSaveResources('file-single', 'catalog', './.data/rss/unprocessed/catalog', 'catalog', 'json')

        setStatus('Шаг 4: Загрузка остальных статических страниц из API...')
        await loadAndSaveResources('file-full', 'static', './.data/rss/unprocessed/static', 'static', 'json', 1000, [15, 16, 17, 19, 24])

        setStatus('Шаг 5: Загрузка товаров из API...')
        await loadAndSaveResources('files-batch-pages', 'rss_products', './.data/rss/unprocessed/products', 'products', 'json', 1000, null)

        setStatus('Шаг 6: Загрузка категорий из API...')
        await loadAndSaveResources('file-individual', 'rss_categories', './.data/rss/unprocessed/categories', 'category', 'json', 1, null)

        setStatus('Шаг 7: Формирование фидов для статических страниц...')
        await generateRssXml('./.data/rss/unprocessed/static', './.data/rss/processed/static', 'static', 'static')
        await generateRssXml('./.data/rss/unprocessed/index', './.data/rss/processed/static', 'index', 'index')
        await generateRssXml('./.data/rss/unprocessed/catalog', './.data/rss/processed/static', 'catalog', 'catalog')
        await generateRssXmlForBatchedFiles('./.data/rss/unprocessed/products', './.data/rss/processed/products', 'product')
        await generateRssXmlForBatchedFiles('./.data/rss/unprocessed/categories', './.data/rss/processed/categories', 'category')

        setStatus('Все процессы успешно завершены, все файлы с ресурсами сфоромированы') 
        setStatus(`Время завершения: ${ currentDateTime() }`)
    } catch (error) {
        setStatus('Ошибка в процессе выполнения: ' + error)
    }
    const result = [...statuses]
    clearStatuses()
    return result
}