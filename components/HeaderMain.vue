

<script setup>
const config = useRuntimeConfig()
const appConfig = useAppConfig()

const trackNavigateToRent = () => {
    ym(config.public.metrica_id, 'reachGoal', 'navigate_to_rent')
}
</script>

<template>
    <header>
        <div class="header-wrap header-main__wrap">
            <div class="container">
                <div class="header">
                    <div class="header-top d-flex a-center j-sb">
                        <div class="header-logo__wrap">
                            <NuxtLink
                                to="/"
                                title="Главная"
                                class="header-logo cup"
                                @click="catalogClose()"
                            >
                                <svg>
                                    <use xlink:href="/sprite.svg#sprite--logo"></use>
                                </svg>
                                <div class="header-logo__devider cup"></div>
                                <p v-html="appConfig.content.header.subtitle" class="cup"></p>
                            </NuxtLink>
                        </div>
                        
                        <button
                            @click="toggleOpenCatalog('main')"
                            class="header-catalog__button button-m button-icon-s bg-color-primary color-gray200 bg-color-hover-primary-secondary color-hover-primary gap-8 lapS-d-none"
                            :class="{ active: isCatalogOpen }"
                            id="catalog-open"
                        >
                            <svg
                                v-if="!isCatalogOpen"
                                class="header-catalog__button_open"
                            >
                                <use xlink:href="/sprite.svg#sprite--catalog"></use>
                            </svg>
                            <svg
                                v-else
                                class="header-catalog__button_close"
                            >
                                <use xlink:href="/sprite.svg#sprite--cross"></use>
                            </svg>
                            {{ isCatalogOpen ? 'Закрыть каталог' : 'Каталог' }}
                        </button>

                        <div class="d-flex f-row a-center j-start w-100 mr-12 lapM-d-none">
                            <ul class="header-nav">
                                <li class="parrent">
                                    <span 
                                        class="pre"
                                        @click="catalogClose()"
                                    >
                                        Для бизнеса
                                    </span>
                                    <ul>
                                        <li>
                                            <NuxtLink
                                                to="/dostavka-i-oplata/"
                                                title="Доставка и оплата"
                                                @click="catalogClose()"
                                            >
                                                Доставка и оплата
                                            </NuxtLink>
                                        </li>
                                        <li>
                                            <NuxtLink
                                                to="/o-kompanii/"
                                                title="О компании"
                                                @click="catalogClose()"
                                            >
                                                О компании
                                            </NuxtLink>
                                        </li>
                                        <li>
                                            <NuxtLink
                                                to="/prices/"
                                                title="Цены"
                                                @click="catalogClose()"
                                            >
                                                Цены
                                            </NuxtLink>
                                        </li>
                                        <li
                                            class="rent"
                                            v-if="config.public.active_domain_clear === 'spb.tmlt.ru'"
                                            @click="catalogClose()"
                                        >
                                            <a
                                                href="https://monolitrent.ru/?utm_source=spb_tmlt&utm_content=header_link"
                                                title="Аренда вышек тура"
                                                @click="trackNavigateToRent()"
                                                target="_blank"
                                            >
                                                <svg>
                                                    <use xlink:href="/sprite.svg#sprite--rent-logo"></use>
                                                </svg>
                                                Аренда вышек тура
                                            </a>
                                        </li>
                                    </ul>
                                </li>
                                <li class="parrent">
                                    <span 
                                        class="pre"
                                        @click="catalogClose()"
                                    >
                                        Производство
                                    </span>
                                    <ul>
                                        <li
                                            v-for="link in manufacturingMenuLinks"
                                            :key="link.to"
                                        >
                                            <NuxtLink
                                                :to="`/category/${link.to}`"
                                                :title="link.text"
                                                @click="catalogClose()"
                                            >
                                                {{ link.text }}
                                            </NuxtLink>
                                        </li>
                                    </ul>
                                </li>
                                <li>
                                    <NuxtLink
                                        to="/kontakty/"
                                        title="Контакты"
                                        @click="catalogClose()"
                                    >
                                        Контакты
                                    </NuxtLink>
                                </li>
                            </ul>
                        </div>

                        <div class="header-contacts mr-12">
                            <PopupCallback />
                            <template 
                                v-for="(contact, index) in contacts?.parts" 
                                :key="index"
                            >
                                <a
                                    v-if="contact.show"
                                    :href="`tel:${contact.phone.replace(/\D/g, '')}`"
                                    :title="contact.phone"
                                    class="button-s button-icon-s bg-color-gray500 color-gray900 bg-color-hover-primary-secondary color-hover-primary pr-16"
                                >
                                    <svg>
                                        <use xlink:href="/sprite.svg#sprite--phone"></use>
                                    </svg>
                                    {{ contact.phone }}
                                </a>
                            </template>
                        </div>

                        <div class="header-email d-flex j-end">
                            <template v-for="(contact, index) in contacts?.parts" :key="index">
                                <a
                                    v-if="contact.show"
                                    :href="`mailto:${contact.email}`"
                                    :title="contact.email"
                                    class="button-s button-icon-s button-border-1 bg-color-gray400 color-primary border-color-primary bg-color-hover-primary color-hover-gray200"
                                >
                                    <svg>
                                        <use xlink:href="/sprite.svg#sprite--email"></use>
                                    </svg>
                                    {{ contact.email }}
                                </a>
                            </template>
                        </div>
                    </div>
                    <div class="header-main__mobile d-flex a-center j-sb">
                        <div class="header-logo__wrap">
                            <NuxtLink
                                to="/"
                                title="Главная"
                                class="header-logo cup"
                                @click="catalogClose()"
                            >
                                <svg>
                                    <use xlink:href="/sprite.svg#sprite--logo"></use>
                                </svg>
                                <div class="header-logo__devider cup"></div>
                                <p v-html="appConfig.content.header.subtitle" class="cup"></p>
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
    <PopupCatalogWrapper />
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.header {
    &-top {
        @media screen and (min-width: $tabletS) {
            display: flex;
        }
    }
    &-main {
        &__wrap {
            padding-bottom: 0;
        }
        &__mobile {
            @media screen and (min-width: $tabletS) {
                display: none;
            }
        }
    }
    &-logo {
        &__wrap {
            max-width: 302px;
            width: 100%;
            margin-right: 24px;
            p {
                width: 100%;
                max-width: 164px;
            }
        }
    }
    &-nav {
        gap: 16px;
        .parrent:hover ul {
            z-index: 320;
        }
    }
    &-catalog {
        &__button {
            max-width: 168px;
            height: 40px;
            font-size: 14px;
            &.active {
                white-space: pre;
            }
            @media screen and (max-width: $laptopM) {
                margin-right: 0;
            }
        }
    }
    &-email {
        max-width: 144px;
    }
}
</style>