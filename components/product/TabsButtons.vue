<template>
    <section class="product-tabs__buttons_wrap" id="tabs">
        <div class="container">
            <div class="product-tabs__buttons d-flex a-center gap-12">
                <button 
                    v-for="tab in tabs"
                    :key="tab.id"
                    @click="$emit('changeTab', tab.id)"
                    v-show="!tab.hidden"
                    :class="['product-tabs__buttons_item', 'tab', 'button-s', { 'active': activeTab === tab.id }]"
                >
                    {{ tab.name }}
                </button>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    activeTab: {
        type: Number,
        required: true
    },
    tabs: {
        type: Array,
        required: true
    },
    attributes: {
        type: Object,
        required: true
    },
    content: {
        type: String,
        require: true,
        default: () => {}
    }
})

const changeTab = (tabId) => {
    emit('changeTab', tabId)
}
</script>