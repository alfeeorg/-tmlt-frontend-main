<script setup>
const skeletonAttributesCount = ref(6)

// Функция для генерации случайной ширины
const getRandomWidthClass = (block) => {
    if (block === 'key') {
        const widths = ['w-30', 'w-40', 'w-50', 'w-60']
        return widths[Math.floor(Math.random() * widths.length)]
    } else if (block === 'value') {
        const widths = ['w-10', 'w-20']
        return widths[Math.floor(Math.random() * widths.length)]
    }
}
</script>

<template>
    <div class="products-item__wrap bg-color-gray200">
        
        <div class="products-item">
            <div class="products-item__image">
                <div class="d-block h-100 w-100 border-radius-6 overflow-hidden">
                    <div class="block-preloader d-block h-100 w-100 mxw-140px m-auto"></div>
                </div>
            </div>
            <div class="products-item__content">
                <div class="block-preloader products-item__sku h-16px w-120px"></div>
                <div class="block-preloader products-item__title h-20px w-60"></div>
                <ul class="products-item__attributes p-0 lstn">
                    <li 
                        v-for="(item, index) in skeletonAttributesCount" 
                        :key="index"
                        class="products-item__attributes_item d-flex f-row a-start j-sb"
                    >
                        <div :class="['block-preloader products-item__attributes_key h-16px', getRandomWidthClass('key')]"></div>
                        <div :class="['block-preloader products-item__attributes_value h-16px', getRandomWidthClass('value')]"></div>
                        <!-- <div class="block-preloader products-item__attributes_key h-16px w-50"></div>
                        <div class="block-preloader products-item__attributes_value h-16px w-20"></div> -->
                    </li>
                </ul>
            </div>
        </div>

        <div class="products-item__interactive d-flex f-column j-center">
            <div class="block-preloader products-item__price h-20px w-70"></div>
            <div class="products-item__addcart_wrap d-flex f-column a-center gap-8">
                <div class="block-preloader products-item__addtocart button-s w-100"></div>
            </div>
        </div>

        <div class="products-item__interactive__mob">
            <div class="block-preloader products-item__addtocart button-s w-100 mxw-70 mt-16"></div>
        </div>
    </div>
</template>

<style lang="scss" scoped>

</style>