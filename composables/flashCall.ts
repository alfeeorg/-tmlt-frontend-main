import type { UseFetchOptions } from 'nuxt/app'

export function fleshCallFetch<T> (path: string | (() => string), options: UseFetchOptions<T> = {}) {
    let headers: any = {}

    const xsrf = useCookie('XSRF-TOKEN')
  
    if(xsrf.value) {
      headers['X-XSRF-TOKEN'] = xsrf.value as string
    }

    if(process.server) {
        headers = {
            ...headers,
            ...useRequestHeaders(["referer", "cookie"])
        }
    }

    return useFetch("https://api3.greensms.ru" + path, {
        credentials: "include",
        watch: false,
        ...options,
        mode: 'no-cors',
        headers: {
            ...headers,
            ...options?.headers,
        }
    })
}