<script setup>
const config = useRuntimeConfig()
const isLoading = ref(true)

const props = defineProps({
    qtyLoaderItems: {
        type: Number,
        require: true,
        default: 5
    }
})

onMounted(async () => {
    if (manufacturingFastLinks.value) {
        isLoading.value = false
    }
})
</script>

<template>
    <button 
        v-show="!isLoading"
        class="fastlinks-prev cup"
    >
        <svg>
            <use xlink:href="/sprite.svg#sprite--arrow1-left"></use>
        </svg>
    </button>

    <Swiper
        v-if="!isLoading"
        @swiper="setLinksSwiper"
        :class="'fastlinks'"
        :loop="false"
        :slides-per-view="'auto'"
        :slidesPerGroup="5"
        :space-between="8"
        :navigation="{
            prevEl: '.fastlinks-prev',
            nextEl: '.fastlinks-next',
            clickable: true
        }"
        :pagination="false"
        :modules="[SwiperNavigation]"
    >
        <SwiperSlide
            v-for="link in manufacturingFastLinks"
            :key="link.to"
            class="fastlinks-item cup"
        >
            <NuxtLink
                :to="link.to"
                :title="link.text"
            >
                {{ link.text }}
            </NuxtLink>
        </SwiperSlide>
    </Swiper>

    <div 
        v-else
        class="fastlinks-loader d-flex gap-8 w-100"
    >
        <div 
            v-for="index in qtyLoaderItems"
            :key="index"
            class="fastlinks-item fastlinks-loader__item block-preloader h-32px flex-1 w-auto border-radius-10 cup"
        >
        </div>
    </div>

    <button 
        v-show="!isLoading"
        class="fastlinks-next cup"
    >
        <svg>
            <use xlink:href="/sprite.svg#sprite--arrow1-right"></use>
        </svg>
    </button>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
@import '@/assets/styles/mixins/_mixin-text.scss';

.fastlinks {
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    @media screen and (max-width: $mobile) {
        padding: 0 24px;
    }
    &-item {
        display: flex;
        width: auto;
        height: 32px;
        a {
            width: 100%;
            height: 100%;
            padding: 8px 20px;
            background: #ECEDEF;
            border-radius: 10px;
            @include szBodyS;
            transition: $animation-fast;
            &:hover {
                color: $primary;
                background: $primary-secondary;
                transition: $animation-fast;
            }
            &.router-link-active {
                color: $primary;
                background: $primary-secondary;
                transition: $animation-fast;
            }
        }
        &__active {
            order: -1;
        }
    }
    &-next,
    &-prev {
        width: 24px;
        height: 24px;
        position: absolute;
        padding: 0;
        margin: 0;
        background: transparent;
        border: none;
        color: $gray600;
        transition: $animation-fast;
        z-index: 10;
        opacity: 1;
        visibility: visible;
        @media screen and (max-width: $mobile) {
            display: none;
        }

        &.swiper-button-disabled {
            height: 0;
            width: 0;
            opacity: 0;
            overflow: hidden;
            visibility: hidden;

            @media screen and (max-width: $mobile) {
                width: 24px;
                height: 24px;
                opacity: 1;
                overflow: visible;
                visibility: visible;
            }
        }

        &:hover {
            color: $gray800;
            transition: $animation-fast;
            cursor: pointer;
        }
    }
    &-next {
        right: -24px;
        &::before {
            content: '';
            position: absolute;
            top: -10px;
            right: 0;
            width: 198px;
            height: 42px;
            background: linear-gradient(270deg, #F6F7F9 0%, rgba(246, 247, 249, 0) 100%);
            z-index: -1;
            pointer-events: none;
        }
    }
    &-prev {
        left: -24px;
        &::before {
            content: '';
            position: absolute;
            top: -10px;
            left: 0;
            width: 198px;
            height: 42px;
            background: linear-gradient(270deg, #F6F7F9 0%, rgba(246, 247, 249, 0) 100%);
            transform: rotate(180deg);
            z-index: -1;
            pointer-events: none;
        }
    }
    &-loader {
        @media screen and (max-width: $mobile) {
            padding-left: 24px;
            &__item {
                display: none;
                &:nth-child(1),
                &:nth-child(2),
                &:nth-child(3) {
                    display: block;
                }
            }
        }
    }
}
</style>