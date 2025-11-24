<script setup>
const img = useImage()
const isLoading = ref(true)
const props = defineProps({
    category: {
        type: Object,
        require: true,
        default: () => { }
    }
})

const subcategories = ref([])
const sortedSubcategories = ref([])

onMounted(async () => {
    if (props.category.subcategories) {
        subcategories.value = props.category.subcategories
        const nonEmptySubcategories = subcategories.value.filter(sub => sub.all_product_count > 0)
        const emptySubcategories = subcategories.value.filter(sub => sub.all_product_count === 0)
        sortedSubcategories.value = nonEmptySubcategories.concat(emptySubcategories)
    }
    isLoading.value = false
})

const getProductDeclension = (subcategory) => {
    const productCount = subcategory.all_product_count
    const productTitles = ['товар', 'товара', 'товаров']
    return declensionOfNumber(productCount, productTitles)
}
</script>

<template>
    <section
        v-if="props.category.subcategories && props.category.subcategories.length > 0"
        class="subcategories-wrap pos-rel overflow-hidden h-68px"
    >
        <div class="container">
            <Swiper
                v-if="!isLoading"
                :class="'subcategories'"
                :slides-per-view="1"
                :loop="false"
                :space-between="12"
                :navigation="{
                    prevEl: '.subcategories-prev__wrap',
                    nextEl: '.subcategories-next__wrap',
                    clickable: true
                }"
                :pagination="false"
                :breakpoints="{
                    '600': {
                        slidesPerView: '2',
                    },
                    '991': {
                        slidesPerView: '3',
                    },
                    '1280': {
                        slidesPerView: '4',
                    },
                    '1440': {
                        slidesPerView: '5',
                    },
                }"
                :modules="[SwiperNavigation]"
            >

                <div class="subcategories-prev__wrap d-flex a-center j-start h-68px w-140px">
                    <button class="subcategories-prev button-s icon-24 border-radius-50 bg-color-gray200 color-gray900 p-8">
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--arrow2-left"></use>
                        </svg>
                    </button>
                </div>

                <SwiperSlide
                    v-for="subcategory in sortedSubcategories"
                    :key="subcategory.id"
                >
                    <NuxtLink 
                        :to="`/category/${subcategory.url}/`"
                        :title="subcategory.card_title ? subcategory.card_title : subcategory.menu_title"
                        class="subcategories-item d-flex a-center bg-color-gray200 gap-8 p-10 border-radius-12 cup"
                    >
                        <div class="subcategories-item__image">
                            <div class="d-block w-48px h-48px bg-color-gray400 border-radius-6 overflow-hidden">
                                <picture class="d-block w-100 h-100">
                                    <NuxtImg
                                        v-if="subcategory.image && subcategory.image.url"
                                        :src="subcategory.image.url"
                                        :alt="subcategory.image.alt ? subcategory.image.alt : subcategory.card_title"
                                        :title="subcategory.image.title ? subcategory.image.title : subcategory.card_title"
                                        :height="48"
                                        :width="48"
				                        :placeholder="`/tmlt-plug.png`"
                                        :modifiers="{ enlarge: true }"
                                        fit="inside"
                                        format="webp"
                                        class="w-100 h-100"
                                    />
                                    <NuxtImg
                                        v-else
                                        src="tmlt-plug.png"
                                        :alt="category.card_title ? category.card_title : category.menu_title"
                                        :title="category.card_title ? category.card_title : category.menu_title"
                                        :height="48"
                                        :width="48"
                                        :modifiers="{ enlarge: true }"
                                        fit="inside"
                                        class="w-100 h-100"
                                    />
                                </picture>
                            </div>
                        </div>
                        <div class="subcategories-item__content d-flex f-column">
                            <span class="subcategories-item__title text-s anim-fast cup">{{ subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title }}</span>
                            <span
                                v-show="subcategory.all_product_count > 0"
                                class="subcategories-item__counter text-s color-gray700 cup"
                            >
                                <span>{{ subcategory.all_product_count }}</span>&nbsp;{{ getProductDeclension(subcategory) }}
                            </span>
                        </div>
                    </NuxtLink>

                </SwiperSlide>

                <div class="subcategories-next__wrap d-flex a-center j-end h-68px w-140px">
                    <button class="subcategories-next button-s icon-24 border-radius-50 bg-color-gray200 color-gray900 p-8">
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--arrow2-right"></use>
                        </svg>
                    </button>
                </div>

            </Swiper>
            
            <categorySubSliderLoader 
                v-else 
                :qtyLoaderItems="5" 
            />
        </div>
    </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

.subcategories {
    width: 100%;
    position: absolute;
    padding-right: 285px;

    @media screen and (max-width: $laptopXL) {
        position: relative;
        padding-right: 0;
    }

    @media screen and (max-width: $mobile) {
        padding-right: 24px;
        padding-left: 24px;
    }

    &-wrap {
        @media screen and (max-width: $mobile) {
            .container {
                padding: 0;
            }
        }
    }

    &-item {
        &__title {
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            transition: $animation-fast;
        }

        &__image {
            img {
                mix-blend-mode: multiply;
                object-fit: scale-down;
            }
        }
    }

    &-prev,
    &-next {
        box-shadow: 0px 0px 16px rgba(40, 42, 47, 0.08);

        &__wrap {
            position: absolute;
            top: 0;
            z-index: 5;
            opacity: 1;
            visibility: visible;

            &.swiper-button-disabled {
                height: 0;
                width: 0;
                opacity: 0;
                overflow: hidden;
                visibility: hidden;
            }

            @media screen and (max-width: $mobile) {
                display: none;
            }
        }
    }

    &-next {
        &__wrap {
            right: calc((100% - 1408px)/ 2);
            margin-right: 24px;
            padding-right: 12px;
            background: linear-gradient(270deg, #F6F7F9 33.33%, rgba(246, 247, 249, 0) 100%);

            @media screen and (max-width: $laptopXL) {
                right: 0;
                margin: 0;
                padding: 0;
                pointer-events: none;

                button {
                    pointer-events: all
                }
            }
        }
    }

    &-prev {
        &__wrap {
            left: 0;
            background: linear-gradient(270deg, rgba(246, 247, 249, 0) 33.33%, #F6F7F9 100%);

            @media screen and (max-width: $laptopXL) {
                pointer-events: none;

                button {
                    pointer-events: all
                }
            }
        }
    }
}
</style>