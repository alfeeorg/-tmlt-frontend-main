
import { useGeoStore } from '/stores/useGeoStore'

// Объекты с инфой для форм, для отправки на бэк
export default function appendDataForm(props, dataForm) {
    // Сторы, конфиги и плагины
    const config = useRuntimeConfig()
    const userInfo = useGeoStore()

    const { $utmParams } = useNuxtApp(),
        utmParams = $utmParams
    // Страница на которой находится юзер
    const page = window.location.href
    // UTM
    const utmParamsValue = utmParams?.value || null
    // Геоданные, UTM метки, Аттрибуты формы
    const geo = ref({}),
        utm = ref({}), 
        form_attribute = ref({}) 
    // Запись данных в объекты
    geo.value = { 
        ip: userInfo.userIP, 
        location: userInfo.userCity 
    }
    form_attribute.value = {
        form_id: props.popupType, 
        page: page, 
        popup_title: props.popupInfo
    }
    utm.value = { 
        utm_source: utmParamsValue.utm_source,
        utm_medium: utmParamsValue.utm_medium,
        utm_campaign: utmParamsValue.utm_campaign,
        utm_content: utmParamsValue.utm_content,
        utm_term: utmParamsValue.utm_term 
    }
    // Вставка в форму
    dataForm.append('active_city', config.public.active_domain_clear) // Активный домен
    dataForm.append('geo', JSON.stringify(geo.value))
    dataForm.append('form_attribute', JSON.stringify(form_attribute.value))
    if (utmParamsValue && utmParamsValue.utm_source) {
        dataForm.append('utm', JSON.stringify(utm.value))
    }
}