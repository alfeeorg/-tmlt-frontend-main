<template>
    <select :name="name" v-model="selectedValue" @change="handleChange">
        <option v-for="option in options" :key="option.value" :value="option.value">{{ option.text }}</option>
    </select>
</template>
  
<script>
export default {
    props: {
        name: {
            type: String,
            required: true
        },
        options: {
            type: Array,
            required: true
        },
        value: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            selectedValue: this.value
        }
    },
    methods: {
        handleChange() {
            this.$emit('input', this.selectedValue)
        }
    }
  }
</script>