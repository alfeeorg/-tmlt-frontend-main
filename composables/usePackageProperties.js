import { computed } from 'vue'

// Статическое описание свойств упаковки
const packageProperties = [
    { key: 'Вес', value: 'weight', unit: 'weight_unit' },
    { key: 'Длина', value: 'length', unit: 'unit' },
    { key: 'Ширина', value: 'width', unit: 'unit' },
    { key: 'Высота', value: 'height', unit: 'unit' }
]

// Основная функция для использования packageProperties
export function usePackageProperties(data) {
    // Проверяем, есть ли хотя бы одно из размеров упаковки
    const hasPackageSize = computed(() => {
        return packageProperties.some(property => data.package_size?.[property.value])
    })

    // Обрабатываем свойства упаковки
    const processedPackageProperties = computed(() => {
        return packageProperties.map(property => {
            if (property.value === 'weight' && data.package_size.weight) {
                let weightStr = data.package_size.weight
                let weight = parseFloat(weightStr.toString().replace(',', '.'))
                return { ...property, processedValue: weight }
            } else {
                return { ...property, processedValue: data.package_size[property.value] }
            }
        })
    })

    return {
        hasPackageSize,
        processedPackageProperties
    }
}