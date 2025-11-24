<script setup>
const props = defineProps({
    categories: {
        type: Object,
        required: false,
        default: []
    }
})

const displayedCategories = ref(props.categories?.slice(0, 3));
</script>

<template>
    <section class="homepage-catalog__wrap">
        <div class="container">
            <div class="homepage-catalog">
                <div class="d-flex j-center">
                    <NuxtLink to="/catalog/" class="homepage-catalog__all">Перейти ко всем категориям</NuxtLink>
                </div>
                <div class="homepage-catalog__list">
                    <homeCategoriesItem v-for="category in displayedCategories" :key="category.id" :category="category" />
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss">
    @import '@/assets/styles/mixins/_vars.scss';
    .homepage {
        &-catalog {
            .catalog {
                &-item {
                    &:hover {
                        .catalog-item__header {
                            box-shadow: none;
                        }
                    }
                    &__header {
                        background-color: $gray200;
                        text-align: left;
                    }
                    &__content {
                        display: none;
                    }
                }
            }
        }
    }
</style>