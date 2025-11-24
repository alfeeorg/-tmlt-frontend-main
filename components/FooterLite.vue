<template>
    <Minicart />
    <footer class="footer-wrap footer-lite__wrap bg-color-gray400">
        <div class="container">
            <div class="footer-lite pt-40 pb-40 mob-pt-24 mob-pb-24">
                <ul class="footer-lite__nav d-flex a-center gap-20 pl-0 text-s color-black lstn mb-10">
                    <!-- <li>
                        <NuxtLink 
                            to="/vozvrat/" 
                            class="color-hover-primary anim-fast"
                            title="Возврат"
                        >
                            Возврат
                        </NuxtLink>
                    </li> -->
                    <li>
                        <NuxtLink 
                            to="/privacy-policy/" 
                            class="color-hover-primary anim-fast"
                            title="Политика конфиденциальности"
                        >
                            Политика конфиденциальности
                        </NuxtLink>
                    </li>
                    <!-- <li>
                        <NuxtLink 
                            to="/spravka/" 
                            class="color-hover-primary anim-fast"
                            title="Справка"
                        >
                            Справка
                        </NuxtLink>
                    </li> -->
                </ul>
                <p class="footer-lite__info text-s color-gray900 opacity-4 mt-10">Информация о цене и наличии товара, а также о стоимости и условиях доставки <br> является предварительной и будет уточнена в момент оформления заказа.</p>
            </div>
        </div>
    </footer>
</template>

<script setup>

</script>

<style>

</style>