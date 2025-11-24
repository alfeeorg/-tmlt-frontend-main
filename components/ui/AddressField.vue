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
        />
        <ul 
            :class="{ active: showSuggestions }"
            class="input-request__results d-flex f-column bg-color-gray200 border-radius-12 lstn pos-abs l-0 mt-60 w-100 p-4"
            style="z-index: 20;box-shadow: 0px 0px 14px 0px rgba(0, 0, 0, 0.05);"
        >
            <template v-for="(item, index) in request" :key="index">
                <li @click="handleSelectRequest(item)" class="cup text-m color-hover-primary bg-color-hover-gray400 anim-fast border-radius-8 pt-6 pb-6 pl-20 pr-20 w-100">{{ item.unrestricted_value }}</li>
            </template>
        </ul>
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

// DaData - Подсказки: Адреса
const config = useRuntimeConfig(),
      token = config.public.dadata_api_token

// Переменные
const showSuggestions = ref(false)
const request = ref(null)
let shouldWatch = true
let debounceTimer

// Выполнение функции запроса с задержкой
watch(() => props.modelValue,
    (newValue) => {
        if (shouldWatch) {
            clearTimeout(debounceTimer)
            debounceTimer = setTimeout(async () => {
                await findResult(newValue)
                if(newValue.length === 0) {
                    showSuggestions.value = false
                }
            }, 300)
        }
    }
)

// Выбор результата из списка и подстановка в input
const handleSelectRequest = (selected) => {
    shouldWatch = false
    emits('update:modelValue', selected.unrestricted_value)

    showSuggestions.value = false
    setTimeout(() => {
        shouldWatch = true
    }, 400)
}

// Функция для запроса подсказок
const findResult = async (inputValue) => {
    try {
        const response = await fetch("https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address", {
            method: 'POST',
            mode: "cors",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Sec-Fetch-Mode': 'cors',
                "Authorization": "Token " + token,
            },
            body: JSON.stringify({
                query: inputValue,
                count: 5,
            }),
        })

        const data = await response.json()

        // Обработка результата
        request.value = data.suggestions
        if (data.suggestions.length != 0) {
            showSuggestions.value = true
        } else {
            showSuggestions.value = false
        }
    } catch (error) {
        console.error('Ошибка при запросе к DaData API:', error)
    }
}
</script>