<script setup>
const categories = categoriesResults
const sortedCategories = computed(() => {
    return [...categories.value].sort((a, b) => a.menu_title.localeCompare(b.menu_title))
})
</script>

<template>
    <Teleport to="body">
        <div
            v-if="isCatalogOpen"
            class="modal modal-catalog"
        >
            <div class="modal-form__wrap">
                <div
                    class="catalog-menu__wrap"
                    id="catalog-menu"
                >
                    <div class="catalog-menu d-flex f-row ">
                        <popupCatalogMenuLeft :categories="sortedCategories" />
                        <popupCatalogMenuRight :categories="sortedCategories" />
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<style lang="scss">
.catalog {
    &-opened {
        overflow: hidden;
        &__main {
            overflow: hidden;
        }
    }
}
</style>

<style lang="scss" scoped>
.catalog-opened__main {
    .modal {
        height: calc(100vh - 72px);
    }
}

.catalog-menu__left_item,
.catalog-menu__subcategories_image {
    img {
        mix-blend-mode: multiply;
        object-fit: scale-down;
    }
}

.modal {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    left: 0;
    bottom: 0;
    right: 0;
    height: calc(100vh - 156px);
    z-index: 300;
    display: flex;

    &-form {
        &__wrap {
            width: 100%;
            max-width: 100%;
        }
    }
}
</style>