<template>
    <div class="upload-input__wrap">
        <div 
            @dragover="handleDragOver"
            @dragleave="handleDragLeave"
            @drop="handleDrop"
            :class="[{ 'dragging': isDragging }]"
            class="upload-input d-flex f-column a-center j-center bg-color-gray200 border-radius-12 h-52px pos-rel pt-6 pb-6 pl-20 pr-20"
        >
            <input
                @change="handleFileChange"
                type="file"
                multiple="multiple"
                accept=".doc, .docx, .pdf, .txt, .excel, .xml, .csv, .ppt, .png, .jpeg, .jpg, .webp"
                :name="name"
                :id="id"
                class="d-none"
                ref="files"
                v-maska 
            >
            <label
                :for="id" 
                class="upload-label d-flex f-column a-center j-center"
            >
                <template v-if="selectedFileNames.length > 0">
                    <div class="d-flex f-column a-center j-center">
                        <span class="text-m color-gray900">Прикрепленные файлы:</span>
                        <p class="upload-input__files text-s color-primary">
                            <template 
                                v-for="(fileName, index) in selectedFileNames" 
                                :key="fileName"
                            >
                                {{ fileName }}<span v-if="index < selectedFileNames.length - 1">,&nbsp;</span>
                            </template>
                        </p>
                    </div>
                </template>
                <template v-else>
                    <p class="text-m text-center lapL-text-s color-gray900"><span class="color-primary">Выберите файл</span> или перетащите </p>
                    <span 
                        v-if="totalFileSize > 5 * 1024 * 1024 || fileSizeExceeded"
                        class="text-s text-center color-error3"
                    >
                        Общий размер более 5 мб
                    </span>
                    <span 
                        v-else
                        class="text-s text-center lapL-text-xs color-gray700"
                    >
                        Общий размер не более 5 мб
                    </span>
                </template>
            </label>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    name: {
        type: String,
        required: true
    },
    id: {
        type: String,
        required: true
    }
})
const emit = defineEmits(['fileUpload'])
const selectedFileNames = ref([])
const totalFileSize = ref(0)
const fileSizeExceeded = ref(false)
const isDragging = ref(false)

const handleFileChange = (event) => {
    const fileInput = event.target
    let totalSize = 0
    
    if (fileInput.files.length > 0) {
        const files = Array.from(fileInput.files)
        totalSize = files.reduce((acc, file) => acc + file.size, 0)
        
        if (totalSize <= 5 * 1024 * 1024) {
            selectedFileNames.value = files.map(file => file.name)
            fileSizeExceeded.value = false
        } else {
            selectedFileNames.value = []
            totalSize = 0
            fileSizeExceeded.value = true
            fileInput.value = ''
        }
    } else {
        selectedFileNames.value = []
        fileSizeExceeded.value = false
    }
    
    totalFileSize.value = totalSize
    emit('fileUpload', fileInput.files[0])

}

const handleDragOver = (event) => {
    event.preventDefault()
    isDragging.value = true
}

const handleDragLeave = () => {
    isDragging.value = false
}

const handleDrop = (event) => {
    event.preventDefault()
    isDragging.value = false
    const files = event.dataTransfer.files

    let totalSize = 0

    if (files.length > 0) {
        totalSize = Array.from(files).reduce((acc, file) => acc + file.size, 0)

        if (totalSize <= 5 * 1024 * 1024) {
            selectedFileNames.value = Array.from(files).map(file => file.name)
            fileSizeExceeded.value = false
        } else {
            selectedFileNames.value = []
            totalSize = 0
            fileSizeExceeded.value = true
        }
    } else {
        selectedFileNames.value = []
        fileSizeExceeded.value = false
    }

    totalFileSize.value = totalSize
}

</script>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';
.upload {
    &-input {
        border: 1px dashed $gray500;
        transition: $animation-fast;
        * {
            cursor: pointer;
        }
        &:hover {
            border: 1px dashed $primary;
            background-color: $gray400;
            transition: $animation-fast;
        }
        label {
            width: 100%;
            position: relative;
            left: inherit;
            padding: 0;
            opacity: 1;
            z-index: 1;
        }
        input {
            opacity: 0;
            cursor: pointer;
        }
        &.dragging {
            border: 1px dashed $primary;
            background-color: rgba(0, 123, 255, 0.1);
            transition: $animation-fast;
        }
        &__files {
            max-width: 250px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
    }
}
</style>