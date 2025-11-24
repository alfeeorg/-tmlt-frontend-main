import { defineStore  } from 'pinia'

// IP адрес и город
type IP = {
    ip: number;
}
type City = {
    city: string;
}
export const useGeoStore = defineStore('geo', () => {
    const config = useRuntimeConfig(),
        token = config.public.dadata_api_token,
        userIP = ref<IP | null>(null),
        userCity = ref<City | null>(null)

    const getGeo = async () => {
        if (userIP.value === null || userCity.value === null) {
            const { data: ipRequest } = await useFetch(() => `https://api.ipify.org` )
            userIP.value = ipRequest.value as IP
            try {
                const response = await fetch(`https://suggestions.dadata.ru/suggestions/api/4_1/rs/iplocate/address`, {
                    method: 'POST',
                    mode: "cors",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Sec-Fetch-Mode': 'cors',
                        "Authorization": "Token " + token,
                    },
                    body: JSON.stringify({
                        query: userIP,
                    }),
                })
                const data = await response.json()
                userCity.value = data.location.value
            } catch (error) {
                
            }
        }
    }

    return {
        getGeo,
        userIP,
        userCity
    }
})