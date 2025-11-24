// Валидация для форм
import { required, email, minLength, helpers } from '@vuelidate/validators'

// Стандартные поля
export const baseRules = {
    name: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    phone: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 10', minLength(18)),
    },
    privacy: {
        checked (val) {
            return val
        }
    },
}

// Privacy
export const privacyRules = {
    privacy: {
        checked (val) {
            return val
        }
    },
}

// Phone
export const phoneRules = {
    phone: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 10', minLength(18)),
    },
}

// Email
export const emailRules = {
    email: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
        email: helpers.withMessage('Неверный формат данных!', email),
        minLength: helpers.withMessage('Минимальное кол-во символов равно 8', minLength(8)),
    },
}

// Поле загрузки файла
export const fileRules = {
    files: {
        required: false,
    },
}
