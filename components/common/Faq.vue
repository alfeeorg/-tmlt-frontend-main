<template>
    <section 
        v-if="!faqsEmpty" 
        class="common-faq__wrap pt-60 pb-60 mob-p-24 mob-mt-12 mob-bg-color-gray200 mob-border-radius-24"
        id="faqs"
    >
        <div class="container">
            <span class="common-faq__title title-h1 mob-title-h4 text-center mob-text-left d-block">Часто задаваемые вопросы</span>
            <div class="common-faq pt-32 mob-pt-16">
                <div
                    v-for="(item, index) in faqs"
                    :key="index"
                    :class="['common-faq__item', { active: item.isActive }]"
                >
                    <div
                        class="common-faq__question d-flex a-center j-sb bg-color-hover-gray500 icon-16 cup anim-fast p-20 mob-pt-12 mob-pb-12 mob-pl-16 mob-pr-16"
                        @click="toggleItem(index)"
                    >
                        <span class="text-m cup">
                            {{ item.question }}
                        </span>
                        <svg>
                            <use xlink:href="/sprite.svg#sprite--faq-chevron"></use>
                        </svg>
                    </div>
                    <div class="common-faq__answer">
                        <div v-html="item.answer"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
    faqs: {
        type: Object,
        require: true,
        default: () => {}
    }
})
const faqsEmpty = ref(false)
let firstScroll = true

const toggleItem = (index) => {
    props.faqs.forEach((item, i) => {
        if (i === index) {
            item.isActive = !item.isActive
        } else {
            item.isActive = false
        }
    })
}

const handleScroll = () => {
    if (firstScroll) {
        const wrap = document.querySelector('.common-faq__wrap')
        if (!wrap) return

        const items = wrap.querySelectorAll('.common-faq__item')
        const firstItem = items[0]

        const rect = wrap.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0

        if (isVisible) {
            items.forEach((item, index) => {
                if (index !== 0) {
                    const faqItem = props.faqs[index]
                    if (faqItem) {
                        item.classList.remove('active')
                        faqItem.isActive = false
                    }
                }
            })
            firstItem.classList.add('active')
            props.faqs[0].isActive = true

            firstScroll = false
        }
    }
}

onMounted(() => {
    if (props.faqs.length > 0) {
        props.faqs.forEach(item => {
            item.isActive = true
        })
    } else {
        faqsEmpty.value = true
    }
    window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>