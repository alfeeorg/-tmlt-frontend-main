import { statuses, setStatus, clearStatuses, getYandexUserId, getYandexUploadAddress, uploadRssToYandex, getYandexTaskStatus, getYandexAllTasks } from '~/composables/useTurboUtils'
import { currentDateTime } from '~/composables/currentDate'
import fs from 'fs/promises'
import path from 'path'

// Функция задержки на указанное количество миллисекунд
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Функция сортировки файлов по числовому порядку
const numericFileSort = (a, b) => {
    const numA = a.match(/\d+/)
    const numB = b.match(/\d+/)

    // Присваиваем Infinity для файлов без числового индекса, чтобы они оказались в конце списка
    const intA = numA ? parseInt(numA[0], 10) : Infinity
    const intB = numB ? parseInt(numB[0], 10) : Infinity

    return intA - intB
}

// Взаимодействие с Яндексом для отправки RSS
async function uploadRSStoYandex(event) {
    try {
        const yandexUserId = await getYandexUserId()
        if (!yandexUserId) {
            throw new Error("Не удалось получить идентификатор пользователя Яндекс.")
        }

        const baseDirectory = './.data/rss/processed'
        const subFolders = await fs.readdir(baseDirectory)
        let activeTasks = 0

        // Перебор всех подпапок в директории
        for (const folder of subFolders) {
            const folderPath = path.resolve(baseDirectory, folder)
            const files = await fs.readdir(folderPath)
            const xmlFiles = files.filter(file => path.extname(file) === '.xml').sort(numericFileSort)

            for (const file of xmlFiles) {
                const filePath = path.resolve(folderPath, file)
                const rssXml = await fs.readFile(filePath, 'utf-8')

                // Ожидание свободного слота для задачи
                while (activeTasks >= 10) {
                    await delay(5000) // Задержка, чтобы проверить снова
                }

                // Получение адреса загрузки RSS и загрузка файла
                const yandexUploadAddress = await getYandexUploadAddress(yandexUserId)
                if (!yandexUploadAddress) {
                    throw new Error("Не удалось получить адрес для загрузки.")
                }

                // Отправка RSS на Яндекс
                activeTasks++
                uploadRssToYandex(yandexUploadAddress, rssXml)
                    .then(async (taskId) => {
                        console.log(`Файл ${file} загружен, taskId: ${taskId}`)

                        // Проверка статуса задачи загрузки
                        let taskStatus
                        do {
                            await delay(5000) // Ожидание 5 секунд перед проверкой статуса
                            taskStatus = await getYandexTaskStatus(yandexUserId, taskId)
                            console.log(`Статус задачи ${taskId}: ${taskStatus.load_status}`)
                        } while (taskStatus.load_status === 'PROCESSING')

                        if (taskStatus.load_status === 'ERROR' || taskStatus.load_status === 'WARNING') {
                            console.log(`Ошибка при загрузке файла ${file}: ${taskStatus.error_message}`)
                        } else {
                            console.log(`Файл ${file} успешно обработан.`)
                        }
                    })
                    .catch((error) => {
                        console.log(`Ошибка при загрузке файла ${file}:`, error)
                    })
                    .finally(() => {
                        activeTasks-- // Освобождаем слот после завершения задачи
                    })

                await delay(5000) // Интервал между созданием задач
            }
        }
    } catch (error) {
        console.error("Произошла ошибка:", error)
        event.node.res.statusCode = 500
        event.node.res.end("Произошла ошибка при обработке запроса.")
    }
}

async function getAllTasks() {
    const yandexUserId = await getYandexUserId()
    if (!yandexUserId) {
        throw new Error("Не удалось получить идентификатор пользователя Яндекс.")
    }
    const tasks = await getYandexAllTasks(yandexUserId)
    return tasks
}

async function getTask() {
    const yandexUserId = await getYandexUserId()
    if (!yandexUserId) {
        throw new Error("Не удалось получить идентификатор пользователя Яндекс.")
    }
    const task = await getYandexTaskStatus(yandexUserId, 'ebba6f50-a134-11ef-a710-1dc5cd191657')
    return task
}

export async function runAllUploadProcesses() {
    try {
        setStatus(`Время начала: ${ currentDateTime() }`)
        await uploadRSStoYandex()
        setStatus(`Время завершения: ${ currentDateTime() }`)
    } catch (error) {
        setStatus('Ошибка в процессе выполнения: ' + error)
    }
    const result = [...statuses]
    clearStatuses()
    return result
}

export async function runAllUtilsProcesses() {
    try {
        const tasks = await getAllTasks()
        setStatus(tasks)
        const task = await getTask()
        setStatus(task)
    } catch (error) {
        setStatus('Ошибка в процессе выполнения: ' + error)
    }
    const result = [...statuses]
    clearStatuses()
    return result
}




// async function readUploadStatus() {
//     try {
//         const data = await fs.readFile(STATUS_FILE, 'utf-8');
//         return JSON.parse(data);
//     } catch (error) {
//         return {}; // Если файл не существует, возвращаем пустой объект
//     }
// }

// async function updateUploadStatus(fileName, status, errorMessage = null) {
//     const statusData = await readUploadStatus();
//     statusData[fileName] = {
//         status,
//         last_attempt: new Date().toISOString(),
//         ...(errorMessage ? { error_message: errorMessage } : {})
//     };
//     await fs.writeFile(STATUS_FILE, JSON.stringify(statusData, null, 2));
// }

// // Функция загрузки RSS с проверкой статуса и логирования
// async function uploadRSStoYandex(event) {
//     try {
//         const yandexUserId = await getYandexUserId();
//         if (!yandexUserId) {
//             throw new Error("Не удалось получить идентификатор пользователя Яндекс.");
//         }

//         const baseDirectory = './.data/rss/processed';
//         const subFolders = await fs.readdir(baseDirectory);
//         let activeTasks = 0;

//         const uploadStatus = await readUploadStatus();

//         for (const folder of subFolders) {
//             const folderPath = path.resolve(baseDirectory, folder);
//             const files = await fs.readdir(folderPath);
//             const xmlFiles = files.filter(file => path.extname(file) === '.xml').sort(numericFileSort);

//             for (const file of xmlFiles) {
//                 // Пропускаем файлы со статусом OK, обрабатываем только PROCESSING, ERROR или WARNING
//                 if (uploadStatus[file] && ['OK'].includes(uploadStatus[file].status)) {
//                     console.log(`Файл ${file} уже успешно обработан, пропускаем...`);
//                     continue;
//                 }

//                 const filePath = path.resolve(folderPath, file);
//                 const rssXml = await fs.readFile(filePath, 'utf-8');

//                 while (activeTasks >= 10) {
//                     await delay(1000);
//                 }

//                 const yandexUploadAddress = await getYandexUploadAddress(yandexUserId);
//                 if (!yandexUploadAddress) {
//                     throw new Error("Не удалось получить адрес для загрузки.");
//                 }

//                 activeTasks++;
//                 uploadRssToYandex(yandexUploadAddress, rssXml)
//                     .then(async (taskId) => {
//                         console.log(`Файл ${file} загружен, taskId: ${taskId}`);

//                         let taskStatus;
//                         do {
//                             await delay(5000); // Пауза перед запросом статуса
//                             taskStatus = await getYandexTaskStatus(yandexUserId, taskId);
//                             console.log(`Статус задачи ${taskId}: ${taskStatus.load_status}`);
//                         } while (taskStatus.load_status === 'IN_PROGRESS');

//                         // Обновляем статус файла в зависимости от результата
//                         if (taskStatus.load_status === 'ERROR' || taskStatus.PROCESSING === 'WARNING') {
//                             console.log(`Ошибка при обработке файла ${file}: ${taskStatus.error_message}`);
//                             await updateUploadStatus(file, taskStatus.PROCESSING, taskStatus.error_message);
//                         } else if (taskStatus.load_status === 'OK') {
//                             console.log(`Файл ${file} успешно обработан.`);
//                             await updateUploadStatus(file, 'OK');
//                         } else if (taskStatus.load_status === 'PROCESSING') {
//                             console.log(`Файл ${file} находится в обработке, повторная отправка позже.`);
//                             await updateUploadStatus(file, 'PROCESSING');
//                         }
//                     })
//                     .catch(async (error) => {
//                         console.log(`Ошибка при загрузке файла ${file}:`, error);
//                         await updateUploadStatus(file, 'ERROR', error.message);
//                     })
//                     .finally(() => {
//                         activeTasks--;
//                     });

//                 await delay(1000); // Задержка между задачами
//             }
//         }
//     } catch (error) {
//         console.error("Произошла ошибка:", error);
//         event.node.res.statusCode = 500;
//         event.node.res.end("Произошла ошибка при обработке запроса.");
//     }
// }
