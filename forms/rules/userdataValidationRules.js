// Валидация полей для checkout
import { required, email, minLength, helpers } from '@vuelidate/validators'

// Стандартные поля
export const baseRules = {
    // Получатель
    userdataFIO: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataPhone: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 10', minLength(18)),
    },
    userdataEmail: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        email: helpers.withMessage('Неверный формат данных!', email),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 8', minLength(8)),
    },

    // Юр. лицо
    userdataCompany: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataLegalAddress: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataINN: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 10', minLength(10)),
    },
    userdataKPP: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataOGRN: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },

    // Банк
    userdataBank: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataBIK: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataCOR: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataPaymentAccount: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },

    // Доставка
    userdataDeliveryAddress: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    
    // Контакты на объекте
    userdataObjectFIO: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataObjectPost: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataObjectPhone: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 8', minLength(8)),
    },
}