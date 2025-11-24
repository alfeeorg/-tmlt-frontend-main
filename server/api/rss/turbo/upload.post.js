import { defineEventHandler } from 'h3'
import { runAllUploadProcesses } from '~/server/api/rss/turbo/upload.js'

export default defineEventHandler(async (event) => {
    try {
        // Запуск фоновой задачи без ожидания завершения
        setImmediate(async () => {
            try {
                await runAllUploadProcesses()
                console.log("Процесс загрузки RSS-фидов завершён.")
            } catch (error) {
                console.error("Ошибка при выполнении фоновой задачи:", error)
            }
        })

        // Возвращаем немедленный ответ, чтобы клиенту не приходилось ждать завершения процесса
        return {
            status: 200,
            message: 'Процесс отправки RSS-фидов турбостраниц в Yandex начат',
        }
    } catch (error) {
        console.error('Ошибка при запуске фонового процесса:', error)
        return {
            status: 500,
            message: `Ошибка при запуске фонового процесса: ${error}`
        }
    }
})

// import { defineEventHandler } from 'h3'
// import { runAllUploadProcesses } from '~/server/api/rss/turbo/upload.js'

// export default defineEventHandler(async () => {
//     try {
//         const statuses = await runAllUploadProcesses()
//         return {
//             status: 200,
//             message: 'Отправка rss фидов турбостраниц в Yandex завершена',
//             progress: statuses
//         }
//     } catch (error) {
//         console.error('Ошибка в процессе выполнения:', error)
//         return {
//             status: 404,
//             message: `Ошибка в процессе отправки rss фидов турбостраниц в Yandex: ${error}` 
//         }
//     }
// })