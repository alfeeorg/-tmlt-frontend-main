export const contacts = ref([])
export const requisites = ref([])
export const getContacts = async () => {
    try {
        const { data: contactsResponse } = await useAsyncData(
            'contactsResponse', 
            async () => {
                const contactsData = await $fetch(`/api/fetch/contacts`)
                return contactsData
            }
        )
        contacts.value = contactsResponse.value
    } catch (error) {
        console.error('Ошибка при загрузке контактов из API:', error)
    }
}
export const getRequisites = async () => {
    const config = useRuntimeConfig()
    try {
        const { data: requisitesResponse } = await useAsyncData(
            'requisitesResponse', 
            async () => {
                const requisitesData = $fetch(`/api/fetch/common?path=requisites/${config.public.active_city}`)
                return requisitesData
            }
        )
        requisites.value = requisitesResponse.value
    } catch (error) {
        console.error('Ошибка при загрузке реквизитов из API:', error)
    }
}
