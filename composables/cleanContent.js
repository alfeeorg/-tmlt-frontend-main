// Функция для очистки контента
export default function cleanContent(content) {
    let cleaned = content?.replace(/(<[^>]+) style=".*?"/g, '$1')     // Удаление атрибута style
        .replace(/\s+aria-level=".*?"/g, '')        // Удаление атрибута aria-level
        .replace(/<br\s*\/?>/g, '')                 // Удаление тега br
        .replace(/&nbsp;/g, ' ')                    // Замена &nbsp; на пробелы
        .replace(/<p>\s*<\/p>/g, '')                // Удаление пустых тегов p

    // Повторная очистка до тех пор, пока все пустые теги p не будут удалены
    while (/<p>\s*<\/p>/.test(cleaned)) {
        cleaned = cleaned.replace(/<p>\s*<\/p>/g, '')
    }
    return cleaned
}