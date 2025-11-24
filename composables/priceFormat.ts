export default function priceFormat(value: any) {
    // Преобразуем значение в число
    const numericValue = parseFloat(value)
    
    // Проверяем, является ли число целым
    if (!isNaN(numericValue) && numericValue % 1 === 0) {
        // Если целое, просто возвращаем его в виде строки
        return numericValue.toLocaleString('ru-RU');
    } else {
        // Если нецелое, форматируем десятичную часть
        const formattedDecimal = numericValue.toFixed(2).split(".")[1];

        // Проверяем, если десятичная часть равна "00", то оставляем один ноль
        const decimalPart = formattedDecimal === "00" ? "0" : formattedDecimal;

        // Возвращаем число в виде строки с отформатированной десятичной и тысячными частями
        return `${Math.floor(numericValue).toLocaleString('ru-RU')}.${decimalPart}`;
    }
}