export default function currentDate() {
    const date = new Date()
    const day = date.toLocaleDateString('ru-RU', { day: '2-digit' })
    const month = date.toLocaleDateString('ru-RU', { month: '2-digit' })
    const year = date.toLocaleDateString('ru-RU', { year: 'numeric' })

    // Форматируем дату в виде "день.месяц.год"
    const formattedDate = `${day}.${month}.${year}`

    return formattedDate
}

export function currentDateTime() {
    const date = new Date()
    return date.toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })
}