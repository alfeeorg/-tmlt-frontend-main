<template>
    <div class="textarea-wrap" :class="{ 'textarea-filled': isTextareaFilled }">
        <label :for="id" :class="{ active: isTextareaFilled || isTextareaFocused }">{{ label }}</label>
        <textarea
            :type="type"
            :name="name"
            :placeholder="placeholder"
            :id="id"
            :value="modelValue"
            @input="handleTextarea"
            @focus="handleFocus"
            @blur="handleBlur"
            @keydown="$emit('keydown', $event)"
        />
    </div>
</template>

<script>
export default {
    props: {
        label: String,
        type: {
            type: String,
            default: 'text',
        },
        name: String,
        placeholder: String,
        id: String,
        value: String,
        modelValue: String
    },
    emits: ['update:modelValue'],
    data() {
        return {
            isTextareaFilled: false,
            isTextareaFocused: false,
        }
    },
    methods: {
        handleTextarea(event) {
            this.isTextareaFilled = event.target.value.length > 0
            this.$emit('update:modelValue', event.target.value)
        },
        handleFocus() {
            this.isTextareaFocused = true
        },
        handleBlur() {
            this.isTextareaFocused = false
        },
    },
}
</script>


