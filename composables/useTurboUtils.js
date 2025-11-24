import { domainClear } from '~/composables/useTurboMeta'
const config = useRuntimeConfig()
const yandexToken = config.yandex_webmaster_token
const uploadMode = 'DEBUG'

// Запись и очистка статусов выполнения процессов
export const statuses = []
export function setStatus (status) {
    statuses.push(status)
    if (process.server) {
        console.log(status)
    }
}
export function clearStatuses() {
    statuses.length = 0
}

// Получение идентификатора пользователя
export async function getYandexUserId() {
    const yandexUser = await $fetch(`https://api.webmaster.yandex.net/v4/user`, {
        method: 'GET',
        headers: {
            'Authorization': `OAuth ${yandexToken}`
        }
    })
    return yandexUser?.user_id
}

// Получение адреса для загрузки RSS
export async function getYandexUploadAddress(yandexUserId) {
    const uploadAddress = await $fetch(`https://api.webmaster.yandex.net/v4/user/${yandexUserId}/hosts/https:${domainClear}:443/turbo/uploadAddress?mode=${uploadMode}`, {
        method: 'GET',
        headers: {
            'Authorization': `OAuth ${yandexToken}`
        }
    })
    return uploadAddress?.upload_address
}

// Загрузка RSS в Яндекс
export async function uploadRssToYandex(uploadAddress, rssXml) {
    const load = await $fetch(uploadAddress, {
        method: 'POST',
        headers: {
            'Authorization': `OAuth ${yandexToken}`,
            'Content-Type': 'application/rss+xml',
            // 'Content-Encoding': 'gzip'
        },
        body: rssXml
    })
    return load?.task_id
}

// Получение статуса загрузки RSS
export async function getYandexTaskStatus(yandexUserId, loadTaskId) {
    const task = await $fetch(`https://api.webmaster.yandex.net/v4/user/${yandexUserId}/hosts/https:${domainClear}:443/turbo/tasks/${loadTaskId}`, {
        method: 'GET',
        headers: {
            'Authorization': `OAuth ${yandexToken}`
        }
    })
    return task
}

// Получение всех тасков
export async function getYandexAllTasks(yandexUserId) {
    const tasks = await $fetch(`https://api.webmaster.yandex.net/v4/user/${yandexUserId}/hosts/https:${domainClear}:443/turbo/tasks`, {
        method: 'GET',
        headers: {
            'Authorization': `OAuth ${process.env.NUXT_YANDEX_API_TOKEN}`
        }
    })
    return tasks
}