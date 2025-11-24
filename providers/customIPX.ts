import { joinURL, encodePath, encodeParam } from 'ufo'
import type { ProviderGetImage } from '@nuxt/image'
import { createOperationsGenerator } from '#image'

// Генератор операций
const operationsGenerator = createOperationsGenerator({
	keyMap: {
		format: 'f',
		fit: 'fit',
		width: 'w',
		height: 'h',
		resize: 's',
		quality: 'q',
		background: 'b',
	},
	joinWith: ',',
	formatter: (key: any, val: any) => encodeParam(key) + '=' + encodeParam(val),
})

// Функция получения изображения
export const getImage: ProviderGetImage = (src, { modifiers = {}, baseURL } = {}) => {
	const config = useRuntimeConfig()

	// Проверяем, является ли src ссылкой на заглушку
	if (src.includes('tmlt-plug.png')) {
		const domain = config.public.active_domain_full
		return {
			url: `${domain}tmlt-plug.png`, // Возвращаем полную ссылку на заглушку
		}
	}

	// Если baseURL не указан, используем значение из конфига
	if (!baseURL) {
		baseURL = config.public.ipx_url
	}

	// Если указаны width и height, конвертируем их в resize
	if (modifiers.width && modifiers.height) {
		modifiers.resize = `${modifiers.width}x${modifiers.height}`
		delete modifiers.width
		delete modifiers.height
	}

	// Генерация параметров
	const params = operationsGenerator(modifiers) || '_'

	// Возвращаем URL
	return {
		url: joinURL(baseURL, params, encodePath(src)),
	}
}