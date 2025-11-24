<template>
    <div class="product-tabs__content_item product-tabs__content_payments">
        <h3 class="title-h4 d-none mob-d-block">Методы оплаты</h3>
        <div class="product-tabs__payments">
            <div class="product-tabs__payments_content">
                <h3>Физические лица</h3>
                <p>Персонализированный эквайринг выставленный менеджером компании. Предоплата по предварительному согласованию укомплектованного заказа - 100%.</p>
                <h3>Юридические лица</h3>
                <p>Оплата через банковский счет на реквизиты {{ requisites.company_name }}. Предоплата по предварительному согласованию укомплектованного заказа - 100%</p>
            </div>
            <commonRequisites />
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss">
.product {
    &-tabs {
        &__payments {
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
}
</style>