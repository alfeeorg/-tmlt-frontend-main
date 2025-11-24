// Подсветка совпадений в результатах поиска
function normalizeString(string) {
    return string.replace(/ё/gi, 'е');
}
  
export default function highlightMatches(text, query) {
    // Разбиваем запрос на отдельные слова
    const queries = normalizeString(query).split(/[-\s/]+/).filter(q => q.trim() !== '')

    // Для каждого слова в запросе создаем регулярное выражение и подсвечиваем соответствия
    queries.forEach(q => {
        const escapedQuery = q.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')
        console.log(escapedQuery)
        const regex = new RegExp(`(${escapedQuery})`, 'gi')
        text = text.replace(regex, (match) => `<mark class="highlight cup">${match}</mark>`)
    })

    return text
}


// -----------------------------------------------------------------------------
// function normalizeString(string) {
//     return string.replace(/ё/gi, 'е');
// }

// function escapeRegExp(string) {
//     return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// }

// export default function highlightMatches(text, query) {
//     const normalizedText = normalizeString(text);
//     const normalizedQuery = normalizeString(query);
//     const queries = normalizedQuery.split(/[-\s/]+/).filter(q => q.trim() !== '');

//     const matches = [];
//     queries.forEach(q => {
//         const stem = q.length > 3 ? q.substring(0, q.length - 1) : q;
//         const escapedStem = escapeRegExp(stem);
//         const regex = new RegExp(`\\b${escapedStem}\\w*`, 'gi');
//         console.log(regex)

//         let match;
//         console.log(match)
//         while ((match = regex.exec(normalizedText)) !== null) {
//             matches.push({
//                 start: match.index,
//                 end: regex.lastIndex
//             });
//         }
//     });

//     // Сортируем совпадения по убыванию длины для правильной вставки
//     matches.sort((a, b) => (b.end - b.start) - (a.end - a.start));

//     let lastIndex = 0;
//     const resultParts = [];
//     const textArray = [...text]; // Для корректной работы с суррогатными парами

//     for (const { start, end } of matches) {
//         if (start < lastIndex) continue; // Пропускаем перекрывающиеся совпадения

//         // Добавляем не подсвеченную часть
//         resultParts.push(textArray.slice(lastIndex, start).join(''));
        
//         // Добавляем подсвеченную часть
//         const highlighted = `<mark class="highlight cup">${textArray.slice(start, end).join('')}</mark>`;
//         resultParts.push(highlighted);
        
//         lastIndex = end;
//     }

//     // Добавляем оставшуюся часть текста
//     resultParts.push(textArray.slice(lastIndex).join(''));

//     return resultParts.join('');
// }
// -----------------------------------------------------------------------------


// -----------------------------------------------------------------------------
// export default function highlightMatches(text, query) {
//     // Разбиваем запрос на отдельные слова
//     const queries = normalizeString(query).split(/[-\s/]+/).filter(q => q.trim() !== '')

//     // Для каждого слова в запросе создаем регулярное выражение и подсвечиваем соответствия
//     queries.forEach(q => {
//         // Экранируем специальные символы
//         const escapedQuery = q.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')

//         // Добавляем окончания для поиска
//         const regex = new RegExp(`(${escapedQuery}(?:а|ы|е|у|ом|е|ой|ами|ов|очка)?)`, 'gi')

//         // Подсвечиваем совпадения
//         text = text.replace(regex, (match) => `<mark class="highlight cup">${match}</mark>`)
//     })

//     return text
// }
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// export default function highlightMatches(text, query) {
//     if (!query.trim()) return text;

//     // Функция нормализации строки
//     // const normalizeString = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

//     // Разбиваем запрос на отдельные слова
//     const queries = normalizeString(query)
//         .split(/[-\s/]+/) // Разбиваем по дефисам, пробелам и слэшам
//         .map(q => q.trim())
//         .filter(q => q.length > 0);

//     // Создаем массив для поиска всех подстрок длиной от 3 символов и более
//     const substrings = [];

//     queries.forEach(q => {
//         // Генерируем все возможные подстроки длиной от 3 символов и более
//         for (let i = 0; i < q.length; i++) {
//             for (let j = i + 3; j <= q.length; j++) {
//                 substrings.push(q.slice(i, j));
//             }
//         }
//     });

//     // Для каждого подстроки ищем в тексте и подсвечиваем
//     substrings.forEach(sub => {
//         const escapedSub = sub.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'); // Экранируем спецсимволы
//         const regex = new RegExp(`(${escapedSub})`, 'gi'); // Ищем совпадения в тексте

//         // Для каждой подстроки проверяем, где оно встречается в тексте
//         // Заменяем только те части текста, где подстрока совпадает
//         text = text.replace(regex, (match) => {
//             // Подсвечиваем только совпадение с этой подстрокой
//             return `<span class="highlight">${match}</span>`;
//         });
//     });

//     return text;
// }
// -----------------------------------------------------------------------------