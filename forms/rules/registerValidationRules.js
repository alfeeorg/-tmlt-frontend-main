// Валидация для страницы входа
import { required, helpers } from '@vuelidate/validators'

// Стандартные поля
export const registerRules = {
    userdataFIO: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataEmail: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataPassword: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
}