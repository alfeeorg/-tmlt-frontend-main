// Поля формы checkout
export const formData = reactive({
    // Получатель
    checkoutFIO: '',
    checkoutPhone: '',
    checkoutEmail: '',
    // Юр. лицо
    checkoutCompany: '',
    checkoutCompanyINN: '',
    checkoutCompanyKPP: '',
    checkoutCompanyOGRN: '',
    checkoutCompanyAddress: '',
    // Банк
    checkoutBank: '',
    checkoutBankBIC: '',
    checkoutBankCorrespondentAccount: '',
    checkoutBankPaymentAccount: '',
    // Доставка - Адрес 
    checkoutDeliveryAddress: '',
    // Самовывоз - Время 
    checkoutPickupDate: '',
    // Контакты на объекте
    checkoutObjectFIO: '',
    checkoutObjectPost: '',
    checkoutObjectPhone: '',
    checkoutObjectComment: ''
})