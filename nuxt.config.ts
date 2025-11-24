// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    runtimeConfig: {
        api_token: process.env.NUXT_API_TOKEN,
        api_secret_dadata: process.env.NUXT_DADATA_API_SECRET_TOKEN,
        yandex_webmaster_token: process.env.NUXT_YANDEX_API_TOKEN,
        public: {
            api_url_common: process.env.NUXT_PUBLIC_API_URL_COMMON,
            api_url_city: process.env.NUXT_PUBLIC_API_URL_CITY,
            api_url_form: process.env.NUXT_PUBLIC_API_URL_FORM,
            api_url_checkout: process.env.NUXT_PUBLIC_API_URL_CHECKOUT,
            active_domain_full: process.env.NUXT_PUBLIC_ACTIVE_DOMAIN_FULL,
            active_domain_clear: process.env.NUXT_PUBLIC_ACTIVE_DOMAIN_CLEAR,
            active_city: process.env.NUXT_PUBLIC_ACTIVE_CITY,
            metrica_id: Number(process.env.NUXT_PUBLIC_METRICA_ID),
            roistat_id: process.env.NUXT_PUBLIC_ROISTAT_ID,
            dadata_api_token: process.env.NUXT_PUBLIC_DADATA_API_TOKEN,
        },
        turnstile: {
            secretKey: process.env.NUXT_TURNSTILE_SECRET_KEY,
        },
    },
    app: {
        head: {
            title: 'ООО Титан-монолит',
            htmlAttrs: {
                lang: 'ru'
            },
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'author', content: 'https://github.com/majbernhardt' },
            ],
            link: [{ rel: 'icon', type: 'image/x-icon', href: process.env.NUXT_PUBLIC_ACTIVE_DOMAIN_FULL + 'favicon.svg' }],
        },
    },
    site: {
        url: process.env.NUXT_PUBLIC_ACTIVE_DOMAIN_FULL,
        trailingSlash: true,
        indexable: process.env.NUXT_PUBLIC_INDEXABLE
    },
    components: {
        global: true,
        dirs: ['~/components']
    },
    modules: [
        'nuxt-swiper',
        '@pinia/nuxt',
        'nuxt3-notifications',
        '@nuxt/image',
        'nuxt-simple-robots',
        '@nuxtjs/turnstile',
        'nuxt-jsonld'
    ],
    turnstile: {
        siteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY,
    },
    css: [
        '@/assets/styles/common.scss',
        '@/assets/styles/style.scss'
    ],
    vite: {
        css: {
            postcss: {
                plugins: [
                    require('autoprefixer'),
                    require('cssnano')({ preset: 'default' })
                ]
            }
        },
        build: {
            cssCodeSplit: false,
            sourcemap: false,
            ssrManifest: true,
            reportCompressedSize: false,
        }
    },
    sourcemap: { 
        server: false, 
        client: false
    },
    nitro: {
        $production: {
            routeRules: {
                '/dostavka-i-oplata/':                          { swr: 10800 },
                '/titan-monolit/':                              { swr: 10800 },
                '/kontakty/':                                   { swr: 10800 },
                '/privacy-policy/':                             { swr: 10800 },
                '/':                                            { swr: true },
                '/catalog/':                                    { swr: true },
                '/prices/':                                     { swr: true },
                '/category/**':                                 { swr: true },
                '/product/**':                                  { swr: true },
                '/prices/**':                                   { swr: true },
            },
            minify: true,
        },
        $development: {
            routeRules: {
                '/dostavka-i-oplata/':                          { swr: false },
                '/titan-monolit/':                              { swr: false },
                '/kontakty/':                                   { swr: false },
                '/privacy-policy/':                             { swr: false },
                '/':                                            { swr: false },
                '/catalog/':                                    { swr: false },
                '/prices/':                                     { swr: false },
                '/category/**':                                 { swr: false },
                '/product/**':                                  { swr: false },
                '/prices/**':                                   { swr: false },
            },
            minify: false,
        },
        // Работает только в prod режиме
        storage: {
            'cache': {
                driver: 'redis',
                ttl: 1800,
                url: process.env.NUXT_REDIS_PRIVATE_URL,
                base: process.env.NUXT_PUBLIC_REDIS_DRIVER_BASE
            }
        },
        // Работает только в dev режиме
        devStorage: {
            'cache': {
                driver: 'fs', // Используем файловую систему
                base: './.nitro-cache' // Путь до папки для хранения кеша
            }
        },
    },
    swiper: {
        prefix: 'Swiper',
        styleLang: 'scss',
        modules: ['navigation', 'pagination', 'thumbs', 'free-mode', 'effect-fade'],
    },
    $production: {
        image: {
            provider: 'customIPX',
            providers: {
                'customIPX': {
                    provider: '~/providers/customIPX.ts',
                    options: {
                        baseURL: process.env.NUXT_PUBLIC_IPX_URL,
                    },
                },
            }
        },
    },
    $development: {
        image: {
            inject: true,
            domains: ['storage.yandexcloud.net']
        },
    },
    robots: {
        groups: [
            {
                userAgent: ['*'],
                allow: ['/'],
                disallow: [
                    '/cart', 
                    '/cart/*', 
                    '/cart/product=*',
                    '/checkout',
                    '/thankyou-*',
                    '/login', 
                    '/logout', 
                    '/register', 
                    '/account', 
                    '/forgot-password',
                    '/api',
                    '/api/**'
                ],
            },
            {
                userAgent: ['Yandex'],
                cleanParam: [
                    'roistat_visit /*', 
                    'utm_referer /*', 
                    'utm_ya_campaign /*', 
                    'yabizcmpgn /*', 
                    'utm_candidate /*', 
                    'etext /*', 
                    'add-to-cart /*', 
                    'product /cart',
                    'change_city=true /*',
                    'change_city /*',
                    'yprqee /*',
                    'ycylid /*',
                    'ychyd /*',
                    'yclyd /*',
                    'yhic /*',
                ],
            },
        ],
        sitemap: 'sitemap_index.xml',
        credits: false
    },
    devServer: {
        host: process.env.HOST,
        port: Number(process.env.PORT),
    },
    devtools: {
        enabled: Boolean(process.env.NUXT_DEVTOOLS),
        vscode: {},
        timeline: {
            enabled: true
        }
    },
})