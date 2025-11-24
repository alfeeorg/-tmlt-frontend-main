<script setup>
const props = defineProps({
    isSubstrateAreaActive: {
        type: Boolean,
        required: true,
        default: false
    }
})

const emit = defineEmits(['update:isSubstrateAreaActive'])

const openedClass = ref(false)
const closedClass = ref(false)


watch(() => props.isSubstrateAreaActive, (newValue) => {
    if (newValue) {
        closedClass.value = false
        setTimeout(() => {
            openedClass.value = true
        }, 0)
    } else {
        openedClass.value = false
        closedClass.value = true
        setTimeout(() => {
            closedClass.value = false
            emit('update:isSubstrateAreaActive', false)
        }, 450)
    }
})

function openSubstrateArea() {
    emit('update:isSubstrateAreaActive', true)
    setTimeout(() => {
        openedClass.value = true
    }, 0)
}

function closeSubstrateArea() {
    openedClass.value = false
    closedClass.value = true
    setTimeout(() => {
        emit('update:isSubstrateAreaActive', false)
        closedClass.value = false
    }, 450)
}
</script>

<template>
    <Teleport to="body">
        <section 
            v-if="isSubstrateAreaActive || closedClass"
            :class="['substrate-area', { opened: openedClass, closed: closedClass }]"
        ></section>
    </Teleport>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/mixins/_vars.scss';

.substrate-area {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: #00000026;
    overflow: hidden;
    z-index: 201;
    cursor: default;
    opacity: 0;
    transition: $animation-slow;
    &.opened {
        opacity: 1;
    }
    &.closed {
        opacity: 0;
    }
}
</style>