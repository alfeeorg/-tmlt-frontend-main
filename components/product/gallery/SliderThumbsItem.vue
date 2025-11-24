<script setup>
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
</script>

<template>
	<div 		
		class="product-slider__thumbs_item w-54px h-54px bg-color-gray400 border-radius-4 overflow-hidden cup"
		:class="'fit-' + fit"
	>
		<picture class="d-block w-100 h-100">
			<NuxtImg
				:src="slide.url || config.public.api_url_common + slide.medium_url"
				:alt="slide?.pivot?.alt || slide?.alt || product?.card_title || product?.menu_title"
				:title="slide?.pivot?.title || slide?.title || product?.card_title || product?.menu_title"
				:height="54"
				:width="54"
				:placeholder="`/tmlt-plug.png`"
				:modifiers="{ enlarge: true }"
				:fit="fit"
				format="webp"
				class="w-100 h-100"
				draggable="false"
			/>
		</picture>
	</div>
</template>