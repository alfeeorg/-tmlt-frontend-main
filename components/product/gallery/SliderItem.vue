<script setup>
import VuePhotoZoomPro from 'vue-photo-zoom-pro'
import 'vue-photo-zoom-pro/dist/style/vue-photo-zoom-pro.css'

const props = defineProps({
    slide: {
        type: Object,
        require: true,
        default: () => { }
    },
	product: {
		type: Object,
		require: true,
		default: () => { }
	},
    fit: {
        type: String,
        require: true,
        default: 'inside'
    },
    scaleDown: {
        type: Boolean,
        require: true,
        default: false
    },
})

const config = useRuntimeConfig()
const img = useImage()

const selectWidth = ref(0),
    selectHeight = ref(0)

function handleUpdate(e) {
    selectWidth.value = e.width
    selectHeight.value = e.height
}
</script>

<template>
    <div class="product-slider__slider_item w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden">
        <div class="d-block w-100 h-100">
            <picture 
                class="d-block w-100 h-100"
                :class="'fit-' + fit"
            >
                <vue-photo-zoom-pro
                    :highUrl="img(slide.url || config.public.api_url_common + slide.medium_url, { h: 1356, w: 1356, f: 'webp', fit: fit, enlarge: true })"
                    :width="selectWidth"
                    :height="selectHeight"
                    @update="handleUpdate"
                    class="d-block w-100 h-100"
                >
                    <a 
                        :href="img(slide.url || config.public.api_url_common + slide.medium_url, { h: 1024, w: 1024, f: 'webp', fit: fit, enlarge: true })"
                        data-fancybox="product-slider"
                        class="d-block w-100 h-100"
                        draggable="false"
                    >
                        <NuxtImg
                            :src="slide.url || config.public.api_url_common + slide.medium_url"
                            :alt="slide?.pivot?.alt || slide?.alt || product?.card_title || product?.menu_title"
                            :title="slide?.pivot?.title || slide?.title || product?.card_title || product?.menu_title"
                            :height="452"
                            :width="452"
                            :placeholder="`/tmlt-plug.png`"
                            :modifiers="{ enlarge: true }"
                            :fit="fit"
                            format="webp"
                            class="w-100"
                            draggable="false"
                        />
                    </a>
                </vue-photo-zoom-pro>
            </picture>
        </div>
    </div>
</template>