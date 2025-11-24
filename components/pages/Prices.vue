<script setup>
const config = useRuntimeConfig()

const { data: categories } = await useFetch(() => `/api/price_categories`, {
    baseURL: config.public.api_url_common
})

const sortedCategories = categories.value.sort((a, b) => a.menu_title.localeCompare(b.menu_title))

const categoriesStartingWithLetter = (letter) => {
  return sortedCategories.filter(category => category.menu_title.charAt(0) === letter)
}

const uniqueFirstLetters = Array.from(new Set(sortedCategories.map(category => category.menu_title.charAt(0))));
</script>

<template> 
    <section class="prices-categories__wrap">
        <div class="container">
            <div class="prices-categories d-flex f-column gap-12">
                <div v-for="letter in uniqueFirstLetters" :key="letter" class="prices-categories__block">
                    <span class="prices-categories__letter title-h4 color-primary d-block w-maxc pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">{{ letter }}</span>
                    <div class="prices-categories__list">
                        <div v-for="cat in categoriesStartingWithLetter(letter)" :key="cat.id" class="prices-categories__list_item border-radius-10 pt-10 pb-10 pl-20 mob-pl-24 pr-20 mob-pr-24">
                            <NuxtLink 
                                :to="`/prices/${cat.url}/`" 
                                class="text-m color-hover-primary"
                                :title="cat.card_title ? cat.card_title : cat.menu_title"
                            >
                                {{ cat.pagetitle }}
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <commonForm :formClasses="'pt-40'" :blockClasses="'bg-color-gray400'" />
</template>

<style>

</style>