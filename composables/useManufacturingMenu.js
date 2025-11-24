// Пункты меню производства
export const manufacturingMenuLinks = computed(() => {
    const config = useRuntimeConfig()
    if (config.public.active_domain_clear === 'tmlt.ru') {
        const links = [
            { to: "kupit-fiksatory-dlya-armatury/", text: "Фиксаторы для арматуры" },
            { to: "kupit-metallicheskie-krovati/", text: "Металлические кровати" },
            { to: "kupit-natyazhnye-tenty/", text: "Натяжные тенты" },
            { to: "kupit-zashchitno-ulavlivayushchaya-setka-zus/", text: "Защитно-улавливающие сетки (ЗУС)" },
            { to: "kupit-stroitelnye-ograzhdeniya-dlya-stroitelstva/", text: "Строительные ограждения" },
            { to: "kupit-vynosnye-ploshchadki/", text: "Выносные строительные площадки" },
            { to: "kupit-melkoshhitovaya-opalubka/", text: "Мелкощитовая опалубка" },
            { to: "kupit-stojki-teleskopicheskie/", text: "Телескопические стойки" },
            { to: "kupit-monolitnuyu-opalubku/", text: "Монолитная стальная опалубка" },
            { to: "obemnye-stojki-dlya-perekrytij/", text: "Объемные стойки для перекрытий" },
        ]
        const sortedLinks = [...links].sort((a, b) => a.text.localeCompare(b.text))
        return sortedLinks
    } else if (config.public.active_domain_clear === 'spb.tmlt.ru') {
        const links = [
            { to: "fiksatory-dlya-armatury/", text: "Фиксаторы для арматуры" },
            { to: "kupit-metallicheskie-krovati/", text: "Металлические кровати" },
            { to: "kupit-natyazhnye-tenty/", text: "Строительные защитные тенты" },
            { to: "kupit-zashchitno-ulavlivayushchaya-setka-zus/", text: "Защитно-улавливающие сетки (ЗУС)" },
            { to: "kupit-stroitelnye-ograzhdeniya/", text: "Строительные ограждения" },
            { to: "kupit-vynosnye-ploshchadki/", text: "Выносные строительные площадки" },
            { to: "kupit-melkoshhitovaya-opalubka/", text: "Мелкощитовая опалубка" },
            { to: "kupit-stojki-teleskopicheskie-dlya-monolitnoj-opalubki/", text: "Телескопические стойки" },
            { to: "kupit-obemnye-stojki/", text: "Объемные стойки для перекрытий" },
            { to: "kupit-opalubku-dlya-sten/", text: "Опалубка для стен" },
        ]
        const sortedLinks = [...links].sort((a, b) => a.text.localeCompare(b.text))
        return sortedLinks
    }
})

// Пункты меню производства в быстрых ссылках
export const manufacturingFastLinks = computed(() => {
    const config = useRuntimeConfig()
    // Определить активный город на основе config.public.active_domain_clear
    if (config.public.active_domain_clear === 'tmlt.ru') {
        const links = [
            { to: "/category/kupit-natyazhnye-tenty/", text: "Тенты" },
            { to: "/brand/stabila/", text: "STABILA" },
            { to: "/brand/keil/", text: "KEIL" },
            { to: "/category/zashhitno-ulavlivaiushhie-sistemy-zus/", text: "ЗУС" },
            { to: "/category/krovati-metallicheskie/", text: "Металлические кровати" },
            { to: "/category/kupit-stalnuiu-monolitnuiu-opalubku-v-moskve/", text: "Опалубка" },
            { to: "/category/kupit-fiksatory-dlya-armatury-v-moskve/", text: "Фиксаторы" },
            { to: "/category/kupit-vynosnye-ploshchadki/", text: "Выносные площадки" },
            { to: "/category/kupit-melkoshhitovaya-opalubka/", text: "МЩО" },
            { to: "/category/obemnye-stojki-dlya-perekrytij/", text: "Стойки перекрытий" },
            { to: "/category/kupit-stroitelnye-ograzhdeniya-dlya-stroitelstva/", text: "Строительные ограждения" },
            { to: "/category/kupit-teleskopiceskie-stoiki-dlia-monolitnoi-opalubki/", text: "Телескопические стойки" },
        ]
        return links
    } else if (config.public.active_domain_clear === 'spb.tmlt.ru') {
        const links = [
            { to: "/category/natyazhnye-tenty/", text: "Тенты" },
            { to: "/brand/stabila/", text: "STABILA" },
            { to: "/brand/keil/", text: "KEIL" },
            { to: "/category/zashhitno-ulavlivaiushhie-sistemy-zus/", text: "ЗУС" },
            { to: "/category/kupit-metallicheskie-krovati/", text: "Металлические кровати" },
            { to: "/category/kupit-opalubku-dlya-sten/", text: "Опалубка" },
            { to: "/category/fiksatory-dlya-armatury/", text: "Фиксаторы" },
            { to: "/category/vynosnye-stroitelnye-ploshhadki/", text: "Выносные площадки" },
            { to: "/category/kupit-melkoshhitovaya-opalubka/", text: "МЩО" },
            { to: "/category/kupit-obemnye-stojki/", text: "Стойки перекрытий" },
            { to: "/category/kupit-stroitelnye-ograzhdeniya/", text: "Строительные ограждения" },
            { to: "/category/kupit-stojki-teleskopicheskie-dlya-monolitnoj-opalubki/", text: "Телескопические стойки" },
        ]
        return links
    }
})