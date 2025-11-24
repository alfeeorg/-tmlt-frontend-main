<template>
    <section class="product-content__wrap pt-60 mob-pt-12 pb-60 mob-pb-0" id="tabs">
        <div class="container">
            <div class="product-content">
                <div class="product-tabs__content">
                    <ProductTabsDescription 
                        :class="{ active: activeTab === 'description' }" 
                        :content="content" 
                    />
                    <ProductTabsAttributes 
                        v-if="showAttributesTab"
                        :class="{ active: activeTab === 'attributes' }" 
                        :brand="brand"
                        :attributes="attributes" 
                    />
                    <ProductTabsDelivery 
                        :class="{ active: activeTab === 'delivery' }" 
                    />
                    <ProductTabsPayments 
                        :class="{ active: activeTab === 'payments' }" 
                    />
                </div>
                <div class="product-sidebar__wrap">
                    <div class="product-sidebar d-flex f-column gap-66 pos-sticky t-60">
                        <ProductSynonyms :synonyms="synonyms"/>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    content: {
        type: String,
        default: () => {}
    },
    brand: {
        type: Object,
        required: true,
        default: () => {}
    },
    attributes: {
        type: Array,
        required: true,
        default: () => {}
    },
    activeTab: {
        type: String,
        required: true
    },
    synonyms: {
        type: Array,
        required: true,
        default: () => {}
    },
})

const showAttributesTab = computed(() => {
    return props.attributes && props.attributes.length > 0
})
</script>