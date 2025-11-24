// Поля формы userdata
export const formData = reactive({
    // Получатель
    userdataFIO: '',
    userdataPhone: '',
    userdataEmail: '',

    // Юр. лицо
    userdataCompany: '',
    userdataLegalAddress: '',
    userdataINN: '',
    userdataKPP: '',
    userdataOGRN: '',
    
    // Банк
    userdataBank: '',
    userdataBIK: '',
    userdataCOR: '',
    userdataPaymentAccount: '',

    // Доставка - Адрес 
    userdataDeliveryAddress: '',

    // Контакты на объекте
    userdataObjectFIO: '',
    userdataObjectPost: '',
    userdataObjectPhone: ''
})