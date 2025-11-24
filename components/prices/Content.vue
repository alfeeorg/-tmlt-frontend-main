<template>
    <section class="common-description__wrap" v-if="cleanedContent">
        <div class="container">
            <div class="common-description" v-html="cleanedContent"></div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    content: {
        type: String,
        require: true,
        default: () => {}
    }
})

const cleanedContent = props.content
    .replace(/(<p[^>]*>)\s*<\/p>/g, '')         // Удаление пустых <p></p>
    .replace(/ class=".*?"/g, '')               // Удаление атрибута class
    .replace(/(<[^>]+) style=".*?"/g, '$1')     // Удаление атрибута style
    .replace(/\s+aria-level=".*?"/g, '')        // Удаление атрибута aria-level
    .replace(/<br\s*\/?>/g, '')                 // Удаление тега br
    .replace(/&nbsp;/g, ' ')                    // Замена &nbsp; на пробелы
</script>