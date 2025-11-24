// Валидация для страницы входа
import { required, helpers } from '@vuelidate/validators'

// Стандартные поля
export const forgotPassRules = {
    email: {
        required: helpers.withMessage('Поле обязательно к заполнению', required),
    }
}