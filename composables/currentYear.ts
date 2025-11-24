export default function currentYear() {
    const date = new Date()
    const year = date.toLocaleDateString('ru-RU', { year: 'numeric' })

    // Форматируем дату в виде "Год"
    const formattedDate = `${year}`

    return formattedDate
}