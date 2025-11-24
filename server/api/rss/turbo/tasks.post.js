import { defineEventHandler } from 'h3'
import { runAllUtilsProcesses } from '~/server/api/rss/turbo/upload.js'

export default defineEventHandler(async () => {
    try {
        const tasks = await runAllUtilsProcesses()
        return {
            status: 200,
            message: 'Список задач в Yandex за последний месяц',
            statuses: tasks
        }
    } catch (error) {
        console.error('Ошибка в процессе выполнения:', error)
        return {
            status: 404,
            message: `Ошибка в процессе получения списка задач: ${error}` 
        }
    }
})