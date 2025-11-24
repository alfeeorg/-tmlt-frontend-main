import { useAuthStore } from "~/stores/useAuthStore"

export default defineNuxtRouteMiddleware((to, from) => {
    const auth = useAuthStore()

    // Дожидаемся инициализации данных о пользователе
    // Если пользователь вошел в систему
    if (auth.isLoggedIn) {
        // Если пользователь пытается зайти на страницы входа или регистрации, перенаправить его на страницу аккаунта
        if (to.name === 'login' || to.name === 'register') {
            return navigateTo('/account', {replace: true})
        }
        // В противном случае разрешить доступ к запрошенной странице
        return
    }
    
    // Если пользователь не вошел в систему
    // Перенаправить на страницу входа, если он пытается зайти на другие страницы
    if (to.name !== 'login' && to.name !== 'register') {
        return navigateTo('/login', {replace: true})
    }
})
