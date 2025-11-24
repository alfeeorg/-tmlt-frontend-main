import { computed } from "vue"

export function useFilteredAttributes(attributes, sliceCount = null, truncateKey = 50, truncateValue = 50, excludedKeys = [], excludedValues = ['instrument']) {
    // Функция для преобразования текстовых ссылок в HTML-ссылки
    function transformLinks(value) {
        const urlPattern = /(https?:\/\/[^\s]+)/g
        return value.replace(urlPattern, (url) => `<a href="${url}" target="_blank">Открыть</a>`)
    }

    // Функция для проверки, содержит ли значение одну из подстрок из excludedValues
    function isExcludedValue(value) {
        return excludedValues.some(substring => value.includes(substring))
    }

    // Свойство для фильтрации, обрезки и преобразования атрибутов
    const filteredAttributes = computed(() => {
        let result = attributes
            .filter(attribute => {
                // Проверяем, не исключён ли атрибут по ключу или значению
                const excludeByKey = excludedKeys.includes(attribute.key)
                const excludeByValue = typeof attribute.value === 'string' && isExcludedValue(attribute.value)
                
                return !excludeByKey && !excludeByValue // Исключаем, если ключ или значение попадают под условия
            })

        // Применяем slice только если sliceCount указан и не равен null
        if (sliceCount !== null) {
            result = result.slice(0, sliceCount)
        }

        return result.map(attribute => {
            // Применяем обрезку к ключу, если truncateKey установлен
            const truncatedKey = truncateKey ? truncateString(attribute.key, truncateKey) : attribute.key

            // Применяем обрезку к значению, если truncateValue установлен и значение не содержит ссылки
            let transformedValue = typeof attribute.value === 'string' ? transformLinks(attribute.value) : attribute.value
            if (truncateValue && typeof attribute.value === 'string' && !/(https?:\/\/[^\s]+)/g.test(attribute.value)) {
                transformedValue = truncateString(attribute.value, truncateValue)
            }

            // Добавляем единицу измерения, если она есть
            transformedValue += attribute.unit ? `&nbsp;${attribute.unit}` : ''

            return {
                ...attribute,
                key: truncatedKey,
                value: transformedValue
            }
        })
    })

    return { filteredAttributes }
}