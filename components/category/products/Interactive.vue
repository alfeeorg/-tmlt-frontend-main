<template>
    <div class="products-interactive d-flex f-row a-center j-sb bg-color-gray200 border-radius-20 mob-border-radius-24 p-20 mob-p-24">
        <div class="products-ordering d-flex mob-f-column a-center mob-a-start text-s gap-16 mob-gap-4">
            <button 
                v-for="(variant, index) in sortedVariants"
                :key="index"
                @click="changeSort(variant.value)"
                :class="['products-ordering__item text-s bg-color-none button-border-none p-0 cup', { active: sortBy === variant.value }]" 
            >
                {{ variant.name }}
            </button>
            <div 
                v-if="productsTotalFactory !== 0"
                class="custom-checkbox__wrap ml-16"
            >
                <input 
                    type="checkbox" 
                    name="" 
                    id="from-factory" 
                    class="custom-checkbox"
                    @click="sortFromFactory()"
                >
                <label for="from-factory">
                    <span class="ml-8">Только под заказ</span>
                </label>
            </div>
        </div>
        <div class="products-views">
            <div class="products-views__tabs d-flex f-row a-center bg-color-gray400 border-radius-6 p-2">
                <button 
                    v-for="view in views"
                    :key="view.id"
                    @click="changeView(view.id)"
                    :class="['products-views__tabs_tab', 'd-flex', 'f-row', 'a-center', 'gap-8', 'cup', { 'active': activeView === view.id }]"
                >
                    <svg shape-rendering="optimizeSpeed">
                        <use :xlink:href="`${ '/sprite.svg#sprite--' + view.icon }`"></use>
                    </svg>
                    <span class="text-s cup mob-d-none">
                        {{ view.name }}
                    </span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    sortBy: {
        type: String,
        required: true,
    },
    sortedVariants: {
        type: Array,
        required: true
    },
    activeView: {
        type: String,
        required: true
    },
    views: {
        type: Array,
        required: true
    },
    productsTotalFactory: {
        type: Number,
        required: true,
        default: 0
    },
    fromFactory: {
        type: Number,
        required: true,
        default: 0
    }
})

// Emits
const emit = defineEmits(['changeSort', 'changeView', 'sortFromFactory'])

// Сортировка
const changeSort = (sortBy) => {
    emit('changeSort', sortBy)
}
// Переключение вида
const changeView = (viewId) => {
    emit('changeView', viewId)
}
// Переключение сортировки по статусу "С завода"
const sortFromFactory = () => {
    emit('sortFromFactory')
}
</script>

<style>

</style>