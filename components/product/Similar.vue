<template>
    <div class="product-similar__wrap">
        <span class="title-h5 color-black2">Похожие категории</span>
        <ul class="product-similar d-flex f-column gap-8 lstn p-0 pr-56 mt-14">
            <li class="product-similar__item button-border-1 border-color-gray500 border-radius-8 d-flex f-row a-center gap-28 pt-10 pb-10 pl-14 pr-14">
                <div class="product-similar__image w-48px mw-48px h-48px">
                    <NuxtLink to="#" class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden">
                        <picture class="w-100">
                            <!-- <source srcset="/product-image.webp" type="image/webp">
                            <img src="/product-image.png" alt="@@title" class="w-100 h-100"> -->
                        </picture>
                    </NuxtLink>
                </div>
                <NuxtLink 
                    to="#" 
                    class="product-similar__title text-s color-hover-primary"
                    title="Категория"
                >
                    Категория
                </NuxtLink>
            </li>
            <li class="product-similar__item button-border-1 border-color-gray500 border-radius-8 d-flex f-row a-center gap-28 pt-10 pb-10 pl-14 pr-14">
                <div class="product-similar__image w-48px mw-48px h-48px">
                    <NuxtLink to="#" class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden">
                        <picture class="w-100">
                            <!-- <source srcset="/product-image.webp" type="image/webp">
                            <img src="/product-image.png" alt="@@title" class="w-100 h-100"> -->
                        </picture>
                    </NuxtLink>
                </div>
                <NuxtLink 
                    to="#" 
                    class="product-similar__title text-s color-hover-primary"
                    title="Категория"
                >
                    Категория
                </NuxtLink>
            </li>
            <li class="product-similar__item button-border-1 border-color-gray500 border-radius-8 d-flex f-row a-center gap-28 pt-10 pb-10 pl-14 pr-14">
                <div class="product-similar__image w-48px mw-48px h-48px">
                    <NuxtLink to="#" class="d-block w-100 h-100 bg-color-gray400 border-radius-6 overflow-hidden">
                        <picture class="w-100">
                            <!-- <source srcset="/product-image.webp" type="image/webp">
                            <img src="/product-image.png" alt="@@title" class="w-100 h-100"> -->
                        </picture>
                    </NuxtLink>
                </div>
                <NuxtLink 
                    to="#" 
                    class="product-similar__title text-s color-hover-primary"
                    title="Категория"
                >
                    Категория
                </NuxtLink>
            </li>
        </ul>
    </div>
</template>

<script setup>
    
</script>