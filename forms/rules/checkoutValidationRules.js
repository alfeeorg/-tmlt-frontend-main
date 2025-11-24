// Валидация полей для checkout
import { required, email, minLength, maxLength, helpers } from '@vuelidate/validators'

// Стандартные поля
export const baseRules = {
    checkoutFIO: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutPhone: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 10', minLength(18)),
    },
    checkoutEmail: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        email: helpers.withMessage('Неверный формат данных!', email),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 8', minLength(8)),
    },
}

// Поля если включен чекбокс юр.лица
export const companyRules = {
    checkoutCompany: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutCompanyINN: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 10', minLength(10)),
        maxLength: helpers.withMessage('Максимальное кол-во символов равно 12', maxLength(12)),
    },
    checkoutCompanyKPP: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutCompanyOGRN: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutCompanyAddress: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
}
export const bankRules = {
    checkoutBank: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutBankBIC: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutBankCorrespondentAccount: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutBankPaymentAccount: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
}

// Если Доставка
export const deliveryRules = {
    checkoutDeliveryAddress: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutObjectFIO: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutObjectPost: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    checkoutObjectPhone: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 8', minLength(8)),
    },
    checkoutObjectComment: {
        required: false,
    },
}

// Если Самовывоз
export const pickupRules = {
    checkoutPickupDate: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
}