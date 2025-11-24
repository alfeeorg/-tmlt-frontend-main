<template>
    <section class="product-common__info_wrap mt-20 mb-22 mob-mt-12">
        <div class="container">
            <div class="product-common__info d-flex f-row mob-f-column-reverse a-center mob-a-start j-sb mob-gap-12">
                <div class="d-flex f-row a-center gap-20">

                    <!-- <a href="#" class="product-common__info_item button-s button-icon-s icon-24 bg-color-none bg-color-hover-none color-primary h-auto p-0 gap-8">
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--product-play"></use>
                        </svg>
                        Смотреть видео
                    </a>

                    <a href="#" class="product-common__info_item button-s button-icon-s icon-24 bg-color-none bg-color-hover-none color-primary h-auto p-0 gap-8">
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--product-search"></use>
                        </svg>
                        Похожие товары
                    </a> -->

                    <button
                        v-if="faqsCount"
                        @click="scrollToElement('faqs')"
                        class="product-common__info_item button-s icon-24 bg-color-none bg-color-hover-none color-primary h-auto p-0"
                    >
                        <span>{{ faqsCount }}</span>&nbsp;{{ faqsDeclension }}
                    </button>

                    <div class="product-common__info_availability d-flex f-row a-center gap-8">

                        <div class="product-common__info_availability_icon color-gray700 icon-24">
                            <svg shape-rendering="optimizeSpeed">
                                <use :xlink:href="`${'/sprite.svg#sprite--' + iconStatus}`"></use>
                            </svg>
                        </div>
                        <span
                            v-if="product.in_stock != 0 && product.count !== 0"
                            class="text-m color-gray700"
                        >Товар в наличии</span>
                        <span
                            v-else
                            class="text-m color-gray700"
                        >Нет в наличии</span>
                    </div>

                </div>
                <span class="product-common__info_sku text-m color-gray700 mob-d-none">Артикул:&nbsp;<span>{{ product.article ? product.article : '-' }}</span></span>
                <span class="product-common__info_sku text-s color-gray700 d-none mob-d-block">Арт.&nbsp;<span>{{ product.article ? product.article : '-' }}</span></span>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    product: {
        type: Object,
        require: true,
        default: () => { }
    }
})

const faqs = ref(props.product.faqs)

const faqsCount = faqs.value.length
const faqsTitles = ['вопрос', 'вопроса', 'вопросов']
const faqsDeclension = declensionOfNumber(faqsCount, faqsTitles)

// Выбираем определенную иконку, если продукт не в наличии
const iconNo = 'count-no',
    iconFew = 'count-few',
    iconSome = 'count-some',
    iconNormal = 'count-normal',
    iconFull = 'count-full'

const iconStatus = computed(() => {
    if (props.product.in_stock === 0 || props.product.count === 0) {
        return iconNo
    } else {
        return iconFull
    }
})
</script>