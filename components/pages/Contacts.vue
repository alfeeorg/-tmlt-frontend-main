<script setup>

</script>

<template>
    <section class="contacts-grid__wrap">
        <div class="container">
            <div class="contacts-grid d-flex f-row mob-f-column j-sb gap-36 mob-gap-12">
                <div
                    v-for="contact in contacts?.parts"
                    :key="contact.id"
                    class="contacts-grid__item button-border-1 border-radius-20 border-color-gray500 mob-bg-color-gray200 overflow-hidden w-100"
                >
                    <div
                        class="contacts-grid__item_map"
                        v-html="`${contact.map}`"
                    ></div>
                    <div class="contacts-grid__item_content p-24">
                        <h4 class="title-h4">{{ contact.type }}</h4>
                        <span class="d-block text-m fw-600 mt-20">Контакты</span>
                        <ul class="d-flex f-column gap-8 lstn p-0 mt-12">
                            <li class="text-s color-gray700">Телефон<span class="color-gray900">&nbsp;—&nbsp;<a v-bind:href="'tel:' + contact.phone.replace(/\D/g, '')">{{ contact.phone }}</a></span></li>
                            <li class="text-s color-gray700">Электропочта<span class="color-gray900">&nbsp;—&nbsp;<a v-bind:href="'mailto:' + contact.email">{{ contact.email }}</a></span></li>
                        </ul>
                        <span class="d-block text-m fw-600 mt-20">Адрес</span>
                        <ul class="d-flex f-column gap-8 lstn p-0 mt-12">
                            <li class="text-s color-gray900">{{ contact.adress }}</li>
                        </ul>
                        <span class="d-block text-m fw-600 mt-20">Время работы</span>
                        <ul class="d-flex f-column gap-8 lstn p-0 mt-12">
                            <li class="text-s color-gray700">{{ contact.work_days }}<span class="color-gray900">&nbsp;—&nbsp;{{ contact.work_time }}</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="contacts-requisites__wrap mt-40 mob-mt-12">
        <div class="container">
            <div class="contacts-requisites">
                <h2 class="contacts-requisites__title title-h2 mb-24">Реквизиты</h2>
                <commonRequisites />
            </div>
        </div>
    </section>
</template>

<style lang="scss">
@import '@/assets/styles/mixins/_vars.scss';

.contacts {
    &-grid {
        &__wrap {
            @media screen and (max-width: $mobile) {
                .container {
                    padding: 0;
                }
            }
        }
    }

    &-requisites {
        &__wrap {
            @media screen and (max-width: $mobile) {
                padding: 24px;
                background: $gray200;
                border-radius: 16px;

                .container {
                    padding: 0;
                }
            }
        }

        .requisites {
            margin-top: 32px;

            &-item {
                &:nth-child(2),
                &:nth-child(3),
                &:nth-child(4),
                &:nth-child(7),
                &:nth-child(8),
                &:nth-child(9) {
                    flex: 1;
                }
            }
        }
    }
}
</style>