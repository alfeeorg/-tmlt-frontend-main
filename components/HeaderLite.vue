<script setup>
const appConfig = useAppConfig()
</script>

<template>
    <header>
        <div class="header-wrap header-lite__wrap">
            <div class="container">
                <div class="header header-lite">
                    <div class="header-logo__wrap">
                        <NuxtLink
                            to="/"
                            class="header-logo cup"
                        >
                            <svg>
                                <use xlink:href="/sprite.svg#sprite--logo"></use>
                            </svg>
                            <div class="header-logo__devider cup"></div>
                            <p v-html="appConfig.content.header.subtitle" class="cup"></p>
                        </NuxtLink>
                    </div>
                    <div class="header-contacts">
                        <PopupCallback :buttonText="'Оставить оптовую заявку'" />
                        <template
                            v-for="(contact, index) in contacts.parts" 
                            :key="index"
                        >
                            <a
                                v-if="contact.show"
                                :href="`mailto:${contact.email}`"
                                class="header-contacts__email button-s button-icon-s button-border-1 bg-color-gray400 color-primary border-color-primary bg-color-hover-primary color-hover-gray200 cup"
                            >
                                <svg>
                                    <use xlink:href="/sprite.svg#sprite--email"></use>
                                </svg>
                                {{ contact.email }}
                            </a>
                            <a
                                v-if="contact.show"
                                :href="`tel:${contact.phone}`"
                                class="header-contacts__phone d-none button-s button-icon-s button-border-1 bg-color-gray400 color-primary border-color-primary bg-color-hover-primary color-hover-gray200 cup"
                            >
                                <svg>
                                    <use xlink:href="/sprite.svg#sprite--phone"></use>
                                </svg>
                                {{ contact.phone }}
                            </a>
                        </template>
                    </div>
                    <div class="header-mobile">
                        <div class="header-mobile__top">
                            <div class="header-mobile__city w-120px">
                                <commonSelectCity />
                            </div>
                            <div class="header-mobile__logo d-flex j-center a-center w-100">
                                <NuxtLink
                                    to="/"
                                    class="d-block h-40px w-40px cup"
                                >
                                    <svg>
                                        <use xlink:href="/sprite.svg#sprite--logo-mobile"></use>
                                    </svg>
                                </NuxtLink>
                            </div>
                            <div class="header-mobile__contacts d-flex f-row j-end w-120px gap-16">
                                <template
                                    v-for="(contact, index) in contacts.parts" 
                                    :key="index"
                                >
                                    <a
                                        v-if="contact.show"
                                        :href="`mailto:${contact.email}`"
                                        class="button-s button-icon-s bg-color-none color-primary cup p-0"
                                    >
                                        <svg>
                                            <use xlink:href="/sprite.svg#sprite--email"></use>
                                        </svg>
                                    </a>
                                    <a
                                        v-if="contact.show"
                                        :href="`tel:${contact.phone}`"
                                        class="button-s button-icon-s bg-color-none color-primary cup p-0"
                                    >
                                        <svg>
                                            <use xlink:href="/sprite.svg#sprite--phone"></use>
                                        </svg>
                                    </a>
                                </template>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>