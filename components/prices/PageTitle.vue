<template>
    <section class="pagetitle-wrap mt-12 mb-20 mob-mb-12">
        <div class="container">
            <div class="pagetitle">
                <h1 class="title-h1--regular mob-title-h4--regular"><slot /></h1>
            </div>
            <div 
                v-if="cleanedContent"
                v-html="cleanedContent"
                class="top-content mt-12"
            >
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    topContent: {
        type: String,
        required: true,
        default: () => {}
    },
})

const cleanedContent = props.topContent
    .replace(/(<p[^>]*>)\s*<\/p>/g, '')         // Удаление пустых <p></p>
    .replace(/ class=".*?"/g, '')               // Удаление атрибута class
    .replace(/(<[^>]+) style=".*?"/g, '$1')     // Удаление атрибута style
    .replace(/\s+aria-level=".*?"/g, '')        // Удаление атрибута aria-level
    .replace(/<br\s*\/?>/g, '')                 // Удаление тега br
    .replace(/&nbsp;/g, ' ')                    // Замена &nbsp; на пробелы
</script>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
@import '@/assets/styles/mixins/_mixin-text.scss';

.top-content {
    width: 100%;
    max-width: 1104px;
    h2 {
        margin: 30px 0;
        @include szTitleH1;
        &:first-child {
            margin-top: 0;
        }
        &:last-child {
            margin-bottom: 0;
        }
    }
    h3 {
        @include szTitleH3;
    }
    h4 {
        @include szTitleH4;
    }
    h5 {
        @include szTitleH5;
    }
    h3, h4,
    h5, h6 {
        margin: 24px 0;
        &:first-child {
            margin-top: 0;
        }
        &:last-child {
            margin-bottom: 0;
        }
    }
    p {
        margin: 12px 0;
        @include szBodyM;
        color: rgba($gray900, .8);
        &:first-child {
            margin-top: 0;
        }
        &:last-child {
            margin-bottom: 0;
        }
    }
    ul,
    ol {
        margin: 12px 0;
        &:first-child {
            margin-top: 0;
        }
        &:last-child {
            margin-bottom: 0;
        }
        padding-left: 15px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        li {
            @include szBodyM;
            color: rgba($gray900, .8);
            p {
                margin: 0;
            }
        }
    }
    ul {
        list-style-type: disc;
    }
    ol {
        list-style-type: decimal;
    }
    img {
        height: 100%;
        width: 100%;
        object-fit: scale-down;
    }
    table {
        height: auto !important;
        width: 100%;
        max-width: 100%;
        column-gap: 0;
        border: 1px solid $gray400;
        border-collapse: collapse;
        @media screen and (max-width: $mobile) {
            display: flex;
            overflow-x: hidden;
        }
        tbody {
            @media screen and (max-width: $mobile) {
                overflow-x: scroll;
            }
            tr {
                @include szBodyM;
                background: $gray400;
                border: 1px solid $gray400;
                border-collapse: collapse;
                td {
                    padding: 6px;
                    border-collapse: collapse;
                    font-weight: 400 !important;
                    * {
                        font-weight: 400 !important;
                    }
                }
                &:first-child {
                    td {
                        font-size: 15px !important;
                        font-weight: 600 !important;
                        * {
                            font-weight: 600 !important;
                        }
                    }
                }
                &:nth-child(2n) {
                    background: transparent;
                }
            }
        }
    }
    iframe {
        width: 100%;
        max-width: 100%;
    }
}
</style>