// Валидация для страницы входа
import { required, helpers } from '@vuelidate/validators'

// Стандартные поля
export const loginRules = {
    userdataEmail: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
    userdataPassword: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    },
}