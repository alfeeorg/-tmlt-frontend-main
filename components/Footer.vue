<script setup>
const appConfig = useAppConfig()
const config = useRuntimeConfig()

// Стартовая дата и время
const startDate = new Date('2024-01-01T13:00:00+03:00') // 01.01.2024 13:00 по мск

// Функция для вычисления разницы между двумя датами в днях
const differenceInDays = (date1, date2) => {
    const diffTime = Math.abs(date2 - date1)
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

// Функция для обновления счетчиков
const updateCounters = () => {
    // Получаем текущую дату и время
    const currentDate = new Date()

    // Вычисляем разницу в днях между текущей датой и стартовой датой
    const daysDifference = differenceInDays(startDate, currentDate)

    // Обновляем счетчик поставщиков (обновляется каждые два дня)
    vendorsCount.value += Math.floor(daysDifference / 2)
}

// Вызываем функцию обновления счетчиков при загрузке страницы
updateCounters()

// Склонения для слова
const productsTitles = ['позиция', 'позиции', 'позиций']
const productsDeclension = declensionOfNumber(productsCount.value, productsTitles)

const vendorsTitles = ['производителя', 'производителей', 'производителей']
const vendorsDeclension = declensionOfNumber(vendorsCount.value, vendorsTitles)
</script>

<template>
    <Minicart />
    <footer class="footer-wrap bg-color-gray400">
        <div class="container">
            <div class="footer-center d-flex f-row tabS-f-column pt-40 pb-40 tabS-pt-40 tabS-pb-24">
                <div class="footer-column">
                    <span class="footer-column__title title-h5">Главное</span>
                    <ul class="footer-nav mt-12 text-m">
                        <li>
                            <NuxtLink
                                to="/catalog/"
                                class="opacity-6 opacity-hover-10"
                                title="Каталог"
                            >
                                Каталог
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                to="/dostavka-i-oplata/"
                                class="opacity-6 opacity-hover-10"
                                title="Доставка и оплата"
                            >
                                Доставка и оплата
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                to="/o-kompanii/"
                                class="opacity-6 opacity-hover-10"
                                title="О компании"
                            >
                                О компании
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                to="/kontakty/"
                                class="opacity-6 opacity-hover-10"
                                title="Контакты"
                            >
                                Контакты
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                to="/prices/"
                                class="opacity-6 opacity-hover-10"
                                title="Цены"
                            >
                                Цены
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                to="/postavshhikam/"
                                class="opacity-6 opacity-hover-10"
                                title="Поставщикам"
                            >
                                Поставщикам
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
                <div class="footer-column">
                    <span class="footer-column__title title-h5">Производство</span>
                    <ul class="footer-nav mt-12 text-m">
                        <li
                            v-for="link in manufacturingMenuLinks"
                            :key="link.to"
                        >
                            <NuxtLink
                                :to="`/category/${link.to}`"
                                class="opacity-6 opacity-hover-10"
                                :title="link.text"
                            >
                                {{ link.text }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
                <div class="footer-column color-gray900 d-flex f-column gap-48 tabS-gap-20">
                    <template
                        v-for="contact in contacts?.parts"
                        :key="contact.id"
                    >
                        <div class="footer-column__item">
                            <span class="footer-column__title title-h5">{{ contact.type }}</span>
                            <ul class="mt-12">
                                <li><span class="opacity-6">{{ contact.adress }}</span></li>
                                <li>
                                    <a
                                        :href="`mailto:${contact.email}`"
                                        class="opacity-6 opacity-hover-10"
                                    >
                                        {{ contact.email }}
                                    </a>
                                </li>
                                <li>
                                    <a
                                        :href="`tel:${contact.phone.replace(/\D/g, '')}`"
                                        class="opacity-6 opacity-hover-10"
                                    >
                                        {{ contact.phone }}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </template>
                </div>
                <div class="footer-column d-flex f-column">
                    <div class="footer-logo d-flex f-row a-center gap-20">
                        <NuxtLink to="/">
                            <svg>
                                <use xlink:href="/sprite.svg#sprite--logo-mobile"></use>
                            </svg>
                        </NuxtLink>
                        <span class="text-m color-gray800">Присоединяйтесь как поставщик или как клиент к оптовому агрегатору нового поколения {{ config.public.active_domain_clear }}</span>
                    </div>
                    <span class="text-s color-gray700 mt-12">{{ priceFormat(productsCount) }} {{ productsDeclension }} от {{ priceFormat(vendorsCount) }} {{ vendorsDeclension }} <br>Обновлено {{ fakeDate() }} в 13:00 по московскому времени</span>
                    <div class="footer-callback anim-fast d-flex f-row a-center gap-16 mt-24">
                        <PopupCallback :buttonText="'Заказать звонок'" :buttonClass="'button-s bg-color-none bg-color-hover-primary-secondary color-primary color-hover-primary border-color-primary border-color-hover-primary-secondary button-border-1'"/>
                        <template 
                            v-for="social in contacts?.contacts"
                            :key="social.key"
                        >
                            <a 
                                :href="social.value" 
                                :title="social.key" 
                                class="color-gray600 color-hover-primary anim-fast d-block w-40px h-40px" 
                                target="_blank"
                            >
                                <svg>
                                    <use :xlink:href="`/sprite.svg#sprite--${ social.key.toLowerCase() }`"></use>
                                </svg>
                            </a>
                        </template>
                    </div>
                </div>
            </div>
            <div class="footer-bottom d-flex f-row a-center tabS-f-column tabS-a-start gap-40 tabS-gap-12 pt-20 pb-20">

                <span
                    class="footer-copy d-block mob-d-none text-m opacity-6"
                    v-if="config.public.active_domain_clear === 'tmlt.ru'"
                >
                    &copy; {{ appConfig.meta.msk.startYear }} – {{ currentYear() }} {{ appConfig.meta.msk.companyName }} Все права защищены.
                </span>
                <span
                    class="footer-copy d-block mob-d-none text-m opacity-6"
                    v-if="config.public.active_domain_clear === 'spb.tmlt.ru'"
                >
                    &copy; {{ appConfig.meta.spb.startYear }} – {{ currentYear() }} {{ appConfig.meta.spb.companyName }} Все права защищены.
                </span>

                <span class="footer-info d-block mob-d-none text-m opacity-6">Время работы отдела поставок: понедельник — пятница, с 09:00 до 17:30</span>
                <NuxtLink
                    to="/sitemap"
                    class="footer-link text-m color-hover-primary anim-fast opacity-6 opacity-hover-10"
                    title="Карта сайта"
                >
                    Карта сайта
                </NuxtLink>
                <NuxtLink
                    to="/privacy-policy/"
                    class="footer-link text-m color-hover-primary anim-fast opacity-6 opacity-hover-10"
                    title="Политика конфиденциальности"
                >
                    Политика конфиденциальности
                </NuxtLink>

                <span
                    class="footer-copy d-none mob-d-block text-m opacity-6"
                    v-if="config.public.active_domain_clear === 'tmlt.ru'"
                >
                    &copy; {{ appConfig.meta.msk.startYear }} – {{ currentYear() }} {{ appConfig.meta.msk.companyName }} Все права защищены.
                </span>
                <span
                    class="footer-copy d-none mob-d-block text-m opacity-6"
                    v-if="config.public.active_domain_clear === 'spb.tmlt.ru'"
                >
                    &copy; {{ appConfig.meta.spb.startYear }} – {{ currentYear() }} {{ appConfig.meta.spb.companyName }} Все права защищены.
                </span>
                
                <span class="footer-info d-none mob-d-block text-m opacity-6">Время работы отдела поставок: понедельник — пятница, с 09:00 до 17:30</span>
            </div>
        </div>
    </footer>
</template>