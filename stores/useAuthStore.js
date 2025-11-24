import { defineStore, skipHydrate } from 'pinia'
import { useLocalStorage } from '@vueuse/core'


// Авторизация
export const useAuthStore = defineStore('auth', () => {
    const user = ref(
        useLocalStorage('pinia/auth', {})
    ),
    isLoggedIn = useCookie('isLoggedIn', false),
    logged = computed(() => !!user.value.token)

    // Получение пользователя
    async function updateCookie() {
        isLoggedIn.value = logged.value
    }

    // Получение пользователя
    async function fetchUser(userdata) {
        user.value = userdata
        await updateCookie()
    }

    // Регистрация
    async function register(info) {
        await useApiFetch('/sanctum/csrf-cookie')
        const register = await useApiFetch('/api/register', {
            method: "POST",
            body: info,
        })
        await fetchUser(register.data.value)
        return register
    }

    // Вход
    async function login(credentials) {
        await useApiFetch('/sanctum/csrf-cookie')
        const login = await useApiFetch('/api/login', {
            method: "POST",
            body: credentials,
        })
        await fetchUser(login.data.value)
        return login
    }

    // Выход
    async function logout() {
        await useApiFetch('/api/logout', {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + user.value.token
            }
        })
        user.value = {}
        await updateCookie()
        navigateTo('/')
    }

    return {
        user: skipHydrate(user),
        login,
        isLoggedIn,
        logout,
        register
    }
})