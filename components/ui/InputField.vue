<template>
    <div class="input-wrap" :class="{ 'input-filled': isInputFilled }">
        <label :for="id" :class="{ active: isInputFilled || isInputFocused }">{{ label }}</label>
        <input
            :type="type"
            :name="name"
            :placeholder="placeholder"
            :id="id"
            :value="modelValue"
            @input="handleInput"
            @focus="handleFocus"
            @blur="handleBlur"
            @keydown="$emit('keydown', $event)"
            v-maska 
            :data-maska="type === 'tel' ? '+7 (###) ###-##-##' : null"
            :disabled
        />
    </div>
</template>

<script setup>
const props = defineProps({
    label: String,
    type: {
        type: String,
        default: 'text',
    },
    name: String,
    placeholder: String,
    id: String,
    disabled: Boolean,
    modelValue: String,
})

const emits = defineEmits(['update:modelValue'])
const isInputFilled = ref(false)
const isInputFocused = ref(false)

const handleInput = (event) => {
    isInputFilled.value = event.target.value.length > 0
    emits('update:modelValue', event.target.value)
}
const handleFocus = () => {
    isInputFocused.value = true
}
const handleBlur = () => {
    isInputFocused.value = false
}
</script>