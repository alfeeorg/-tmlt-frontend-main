<script setup>
const props = defineProps({
    product: {
        type: Object,
        require: true,
        default: () => { }
    },
})

const productSlider = props.product.slider

const thumbsSwiper = ref(null)
const mainSwiper = ref(null)
const thumbsLoaded = ref(false)

const setThumbsSwiper = (swiper) => {
    thumbsSwiper.value = swiper
    thumbsLoaded.value = true
}
const setMainSwiper = (swiper) => {
    mainSwiper.value = swiper
}
const thumbsHoverSwipe = (index) => {
    if (mainSwiper.value && mainSwiper.value.activeIndex !== index) {
        mainSwiper.value.slideTo(index)
    }
}

const getProportions = (width, height) => {
    return width > height ? 'horizontal' : width < height ? 'vertical' : 'proportional'
}
const getFit = (width, height, slideContainerWidth = 452) => {
    const proportion = getProportions(width, height)
    const fit = ref('cover')

    if (proportion === 'vertical') {
        fit.value = width < slideContainerWidth ? 'inside' : 'cover'
    }
    if (proportion === 'horizontal') {
        fit.value = 'cover'
    }
    if (proportion === 'proportional') {
        fit.value = 'inside'
    }
    return fit.value
}
const applyScaleDown = (width, height, slideContainerWidth = 452) => {
    const proportion = getProportions(width, height)
    if (proportion === 'vertical' && width < slideContainerWidth) {
        return true
    }
    return false
}
</script>

<template>
    <div class="product-info__slider d-flex f-row gap-24 mob-p-24">

        <template v-if="productSlider.length === 0 && !product.image">
            <div class="product-slider__plug bg-color-gray400 border-radius-6 overflow-hidden pos-rel">
                <div class="product-info__slider_marker">
                    <span>Прямые оптовые поставки</span>
                </div>
                <NuxtImg
                    src="tmlt-plug.png"
                    :alt="product.card_title ? product.card_title : product.menu_title"
                    :title="product.card_title ? product.card_title : product.menu_title"
                    :height="452"
                    :width="452"
                    fit="inside"
                    class="w-100 h-100"
                    draggable="false"
                />
            </div>
        </template>

        <template v-else>
            <!-- Thumbs слайдера товара -->
            <div class="product-info__slider_thumbs_wrap d-flex f-column">
                <div 
                    v-if="productSlider.length >= 8"
                    class="product-info__slider_nav d-flex a-center j-center"
                >
                    <button 
                        v-show="thumbsLoaded"
                        class="product-info__slider_nav_prev button-s icon-24 border-radius-50 bg-color-gray200 bg-color-hover-gray200 color-gray900 color-hover-primary h-24px w-24px p-0"
                    >
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--arrow1-left"></use>
                        </svg>
                    </button>
                </div>

                <Swiper
                    @swiper="setThumbsSwiper"
                    :modules="[SwiperFreeMode, SwiperThumbs, SwiperNavigation]"
                    :slides-per-view="7"
                    :space-between="0"
                    :watchSlidesProgress="true"
                    :allowTouchMove="false"
                    :direction="'vertical'"
                    :navigation="{
                        prevEl: '.product-info__slider_nav_prev',
                        nextEl: '.product-info__slider_nav_next',
                        clickable: true
                    }"
                    :pagination="false"
                    class="product-slider__thumbs swiper d-flex f-column"
                >
                    <template v-if="productSlider.length !== 0"><!-- Выводится если слайдер НЕ ПУСТОЙ -->
                        <SwiperSlide
                            v-for="(slide, index) in productSlider"
                            :key="slide.id"
                            @mouseenter="thumbsHoverSwipe(index)"
                        >
                            <ProductGallerySliderThumbsItem 
                                :slide="slide"
                                :product="product"
                                :fit="getFit(slide.width, slide.height)"
                                :scaleDown="applyScaleDown(slide.width, slide.height)"
                            />
                        </SwiperSlide>
                    </template>

                    <template v-else><!-- Выводится если слайдер ПУСТОЙ -->
                        <SwiperSlide>
                            <ProductGallerySliderThumbsItem 
                                :slide="product.image"
                                :product="product"
                                :fit="getFit(product.image.width, product.image.height)"
                                :scaleDown="applyScaleDown(product.image.width, product.image.height)"
                            />
                        </SwiperSlide>
                    </template>
                </Swiper>

                <div class="product-info__slider_nav d-flex a-center j-center">
                    <button 
                        v-show="thumbsLoaded"
                        class="product-info__slider_nav_next button-s icon-24 border-radius-50 bg-color-gray200 bg-color-hover-gray200 color-gray900 color-hover-primary h-24px w-24px p-0"
                    >
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--arrow1-right"></use>
                        </svg>
                    </button>
                </div>

            </div>

            <!-- Основной слайдера товара -->
            <Swiper
                @swiper="setMainSwiper"
                :modules="[SwiperThumbs, SwiperEffectFade]"
                :thumbs="{ swiper: thumbsSwiper }"
                :effect="'fade'"
                :loop="false"
                :allowTouchMove="false"
                :slides-per-view="1"
                :space-between="0"
                :pagination="false"
                class="product-slider__slider pos-rel"
            >
                <div class="product-info__slider_marker">
                    <span>Прямые оптовые поставки</span>
                </div>
                <template v-if="productSlider.length !== 0"><!-- Выводится если слайдер НЕ ПУСТОЙ -->
                    <SwiperSlide
                        v-for="slide in productSlider"
                        :key="slide.id"
                    >
                        <ProductGallerySliderItem 
                            :slide="slide"
                            :product="product"
                            :fit="getFit(slide.width, slide.height)"
                            :scaleDown="applyScaleDown(slide.width, slide.height)"
                        />
                    </SwiperSlide>
                </template>

                <template v-else><!-- Выводится если слайдер ПУСТОЙ -->
                    <SwiperSlide>
                        <div class="product-slider__slider_item w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden">
                            <div class="d-block w-100 h-100">
                                <picture class="d-block w-100 h-100">
                                    <ProductGallerySliderItem 
                                        :slide="product.image"
                                        :product="product"
                                        :fit="getFit(product.image.width, product.image.height)"
                                        :scaleDown="applyScaleDown(product.image.width, product.image.height)"
                                    />
                                </picture>
                            </div>
                        </div>
                    </SwiperSlide>
                </template>
            </Swiper>

        </template>

    </div>
</template>