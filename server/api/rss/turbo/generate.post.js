import { defineEventHandler } from 'h3'
import runAllGenerateProcesses from '~/server/api/rss/turbo/generate.js'

export default defineEventHandler(async () => {
    try {
        const statuses = await runAllGenerateProcesses()
        return {
            status: 200,
            message: 'Генерация rss турбостраниц завершена',
            progress: statuses
        }
    } catch (error) {
        console.error('Ошибка в процессе выполнения:', error)
        return {
            status: 404,
            message: `Ошибка в процессе выполнения генерации rss турбостраниц: ${error}`
        }
    }
})