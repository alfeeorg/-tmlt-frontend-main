<script setup>
getContacts() // Загрузка контактов
getRequisites() // Загрузка реквизитов
getCategoriesMenu() // Загрузка категорий для меню
getAllCountResources() // Загрузка количества товаров и категорий

const config = useRuntimeConfig()

useHead({
    htmlAttrs: { 'data-error-page': true },
    link: [{ rel: 'canonical', href: config.public.active_domain_full }],
})

useSeoMeta({
    title: 'Страница не найдена - 404',
    description: 'Страница не найдена - 404',
    robots: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large',
    'lang': 'ru_RU',
    'icon': config.public.active_domain_full + 'favicon.ico',
    ogTitle: 'Страница не найдена - 404',
    description: 'Страница не найдена - 404',
    ogDescription: 'Страница не найдена - 404',
    ogSiteName: 'ООО Титан-монолит',
    ogImage: config.public.active_domain_full + 'tmlt-logo.png',
    ogUrl: config.public.active_domain_full,
    ogLocale: 'ru_RU',
    ogType: 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Страница не найдена - 404',
    twitterDescription: 'Страница не найдена - 404',
    twitterImage: config.public.active_domain_full + 'tmlt-logo.png'
})

const props = defineProps({
  error: Object
})

const dataPage = {
    pagetitle: 'Страница 404',
    url: `page-404`,
}
</script>

<template>
    <Header />
    <main>
        <Breadcrumbs :data="dataPage" />
        <section class="error-wrap mt-16 bg-color-gray400">
            <div class="container">
                <div class="error-wrap__info_wrap">
                    <div class="error-wrap__info d-flex f-column a-center j-center gap-16">
                        <span class="error-code">404</span>
                        <h1 class="error-title title-h1--regular color-gray900 text-center">Cтраница или товар не найдены</h1>
                        <span class="error-subtitle text-m color-gray900 text-center">
                            Перейдите в <NuxtLink to="/catalog/" class="color-primary color-hover-gray800">онлайн-каталог</NuxtLink> 
                            или воспользуйтесь поиском
                        </span>
                        <NuxtLink 
                            to="/" 
                            class="button-l bg-color-none bg-color-hover-primary-secondary color-primary color-hover-primary border-color-primary border-color-hover-primary-secondary button-border-1 pt-10 pb-10 pl-40 pr-40"
                        >
                            На главную
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </section>
    </main>
    <Footer />
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

[data-error-page],
[data-error-page] body {
    scrollbar-gutter: inherit;
}
[data-error-page] main {
    padding: 40px 0;
}
.error {
    &-code {
        color: $gray900;
        font-size: 64px;
        font-weight: 500;
        line-height: 1;
    }
}
</style>