<template>
    <div class="confirm-wrap d-flex f-row a-center j-start gap-8">
        <div
            :class="['input-wrap', { 
                'input-filled': inputPin[index - 1] !== undefined && inputPin[index - 1] !== 0,
                'input-correct': isAllInputsCorrect,
                'input-error': !isAllInputsCorrect && allInputsFilled
            }]"
            v-for="(index, i) in lengthPin"
            :key="index"
        >
            <input
                type="text"
                :name="'pin' + index"
                maxlength="1"
                @paste.prevent="paste($event)"
                @keydown="type($event, index)"
                @mousemove.prevent.stop
                @keydown.arrow-right.prevent="goto( index + 1 )"
                @keydown.arrow-left.prevent="goto( index - 1 )"
                :value="inputPin[index - 1] !== undefined ? inputPin[index - 1] : 0"
                :ref="'pin' + index"
                placeholder="0"
                :disabled="inputPin.length < index - 1"
                :autofocus="index === 0"
            />
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    correctPin: {
        type: Number
    }
})

const lengthPin = ref(4),
    inputPin = ref({'0': 0, '1': 0, '2': 0, '3': 0}),
    pinValue = ref(''),
    allInputsFilled = ref(false),
    onlyCheckOnLastFieldInput = false

const paste = (event) => {
    let pasted = event.clipboardData.getData("text")
    pasted = pasted.replace(/\D/g, "")
    pasted = pasted.substring(0, lengthPin.value)
    if (pasted) {
        inputPin.value = pasted.split("")
        goto(lengthPin.value)
        check()
    }
}

const type = (event, index) => {
    if (event.ctrlKey && event.key === 'v') {
    } else if (event.keyCode === 8) {
        event.stopPropagation()
        event.preventDefault()
        inputPin.value[index - 1] = 0
        goto(index - 1)
    } else {
        let key = event.key.replace(/\D/g, "")
        if (key !== "") {
            inputPin.value[index - 1] = key
            goto(index + 1)
        }
    }
    if ((onlyCheckOnLastFieldInput && index === lengthPin.value) || !onlyCheckOnLastFieldInput) {
        check()
    }
}


const goto = (n) => {
    if (n > lengthPin.value) {
        n = lengthPin.value
    } else if (n < 1) {
        n = 1
    }
    let el = document.querySelector(`input[name=pin${n}`)
    el.focus()
}

const check = () => {
    const pinArray = Object.values(inputPin.value)
    pinValue.value = pinArray.join('')
    if (pinValue.value === props.correctPin.toString()) {
        
    } else {
        
    }
}

const isAllInputsCorrect = computed(() => {
    return pinValue.value === props.correctPin.toString()
})

const updateAllInputsFilled = () => {
    allInputsFilled.value = Object.values(inputPin.value).every(value => value !== undefined && value !== 0)
}

watch(inputPin, () => {
    updateAllInputsFilled()
}, { deep: true })
</script>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
@import '@/assets/styles/mixins/_mixin-input.scss';
@import '@/assets/styles/mixins/_mixin-text.scss';
.popup-confirm {
    @include input;
    width: auto;
    input {
        width: 48px;
        height: 48px;
        padding: 8px;
        text-align: center;
        outline: none !important;
        &:focus, 
        &:focus-within {
            padding: 8px;
            background: transparent;
            border: 1px solid $primary !important;
        }
    }
    .input {
        &-filled {
            input {
                padding: 0;
            }
        }
        &-correct {
            input {
                background: $green;
                &:focus,
                &:focus-within {
                    border-color: $green !important;
                }
            }
        }
    }
}
</style>