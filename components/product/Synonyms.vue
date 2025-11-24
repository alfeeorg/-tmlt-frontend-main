<script setup>
const props = defineProps({
    synonyms: {
        type: Array,
        required: true,
        default: () => {}
    },
})

const synonyms = props.synonyms?.words?.split(';')
</script>

<template>
    <div 
        v-if="synonyms"
        class="product-synonyms__wrap"
    >
        <span class="title-h5 color-black2">Альтернативные названия товара</span>
        <ul class="product-synonyms d-flex f-row f-wrap gap-8 lstn p-0 mt-14">
            <li v-for="(synonym, index) in synonyms" :key="index">
                <span 
                    class="button-s text-s bg-color-gray400 color-gray900 border-radius-30 pt-8 pb-8 cud"
                    :title="synonym"
                >
                    {{ synonym }}
                </span>
            </li>
        </ul>
    </div>
</template>