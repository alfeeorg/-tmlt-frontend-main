import { defineEventHandler } from 'h3'
import runAllProcesses from '~/server/api/sitemap/generate.js'

export default defineEventHandler(async () => {
    try {
        const statuses = await runAllProcesses()
        return {
            status: 200,
            message: 'Генерация карты сайта завершена',
            progress: statuses
        }
    } catch (error) {
        console.error('Ошибка в процессе выполнения:', error)
        return {
            status: 404,
            message: `Ошибка в процессе выполнения генерации карты сайта: ${error}`
        }
    }
})