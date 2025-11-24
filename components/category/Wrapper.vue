<script setup>
const slug = useRoute().params.slug
const config = useRuntimeConfig()

const props = defineProps({
    category: {
        type: Object,
        require: true,
        default: () => {}
    },
    menuSubcategories: {
        type: Object,
        require: true,
        default: () => {}
    },
    content: {
        type: String,
        require: true,
        default: () => {}
    }
})

// Лимит загружаемых товаров
const limit = ref(20)

// Первоначальная загрузка товаров с поддержкой SSR через useAsyncData
const { data: initialProducts } = await useAsyncData(
    'productsData', 
    async () => {
        const productsResponse = await $fetch(`/api/fetch/products`, {
            method: 'POST',
            body: {
                slug: slug,
                startIndex: 0,
                limit: limit.value,
                fromFactory: 0,
                sortBy: 'default'
            }
        })
        return {
            products: productsResponse.products,
            meta: productsResponse.meta
        }
    }
)

// Первоначально загруженные товары
const firstLoadedProducts = initialProducts.value.products
// Количество товаров в ответе после первого запроса
const totalResponse = initialProducts.value.meta.total
// Количество товаров с меткой "С завода"
const totalFactory = initialProducts.value.meta.total_factory

// Взаимодействие с товарами через composable useProducts
const {
    productsContainer,
    products,
    currentPage,
    totalItems,
    totalPages,
    sortBy,
    sortedVariants,
    activeView,
    views,
    productsTotalFactory,
    fromFactory,
    isLoading,
    skeletonItems,
    loadProducts,
    loadMore,
    nextPage,
    prevPage,
    changePage,
    changeSort,
    changeView,
    sortFromFactory
} = useProducts(props, limit.value, firstLoadedProducts, totalResponse, totalFactory)

useJsonld([
    // Разметка для категории Yandex
    {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: props.category.pagetitle,
        image: props.category.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
        description: props.category.description,
        url: config.public.active_domain_full + 'category/' + props.category.url + '/',
        itemListElement: [
            products.value.map(product => ({
                "@type": "Offer",
                name: product.menu_title,
                description: product.description,
                url: config.public.active_domain_full + 'product/' + product.url + '/',
                image: product.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
                sku: product.article,
                priceCurrency: "RUB",
                price: product.price,
                itemCondition: "https://schema.org/NewCondition",
                availability: (product.count !== 0 && priceFormat(product.price) !== '0') ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                seller: {
                    "@type": "Organization",
                    name: "ООО Титан-монолит",
                    url: config.public.active_domain_full,
                    email: contacts.value.email,
                    contactPoint: {
                        "@type": "ContactPoint",
                        telephone: contacts.value.phone,
                        contactType: contacts.value.name
                    },
                    address: {
                        "@type": "PostalAddress",
                        addressCountry: "RU",
                        streetAddress: contacts.value.adress,
                        addressLocality: contacts.value.city,
                    }
                },
            }))
        ]
    },
    // Разметка для категории Google
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: props.category.pagetitle,
        image: props.category.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
        description: props.category.description,
        url: config.public.active_domain_full + 'category/' + props.category.url + '/',
        mainEntity: {
            "@type": "ItemList",
            itemListElement: [
                products.value.map((product, index) => ({
                    "@type": "ListItem",
                    position: index,
                    item: {
                        "@type": "Product",
                        name: product.menu_title,
                        image: product.image?.url || config.public.active_domain_full + 'tmlt-plug.png',
                        description: product.description,
                        sku: product.article,
                        offers: {
                            "@type": "Offer",
                            url: config.public.active_domain_full + 'product/' + product.url + '/',
                            priceCurrency: "RUB",
                            price: product.price,
                            itemCondition: "https://schema.org/NewCondition",
                            availability: (product.count !== 0 && priceFormat(product.price) !== '0') ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                            seller: {
                                "@type": "Organization",
                                name: "ООО Титан-монолит",
                                url: config.public.active_domain_full,
                                email: contacts.value.email,
                                contactPoint: {
                                    "@type": "ContactPoint",
                                    telephone: contacts.value.phone,
                                    contactType: contacts.value.name
                                },
                                address: {
                                    "@type": "PostalAddress",
                                    addressCountry: "RU",
                                    streetAddress: contacts.value.adress,
                                    addressLocality: contacts.value.city,
                                }
                            },
                        },
                    }
                }))
            ]
        }
    }
])
</script>

<template>
    <section class="products-wrap pt-40 mob-pt-12">
        <div class="container">
            <div class="products d-flex gap-40 lapM-gap-20">
                <categorySidebarWrapper :category="category" :menuSubcategories="menuSubcategories" />
                <div class="products-container" ref="productsContainer">
                    <categoryProductsInteractive
                        v-if="totalItems !== 0"
                        :sortBy="sortBy"
                        :sortedVariants="sortedVariants"
                        :activeView="activeView"
                        :views="views"
                        :productsTotalFactory="productsTotalFactory"
                        :fromFactory="fromFactory"
                        @changeSort="changeSort"
                        @changeView="changeView"
                        @sortFromFactory="sortFromFactory"
                    />
                    <categoryProductsList 
                        :totalItems="totalItems" 
                        :products="products" 
                        :content="content" 
                        :activeView="activeView" 
                        :isLoading="isLoading" 
                        :skeletonItems="skeletonItems" 
                    />
                    <categoryProductsLoadMore 
                        :totalItems="totalItems" 
                        :currentPage="currentPage" 
                        :totalPages="totalPages" 
                        @loadMore="loadMore" 
                     />
                    <categoryProductsPagination 
                        v-if="totalPages > 1"
                        :currentPage="currentPage" 
                        :totalPages="totalPages"
                        @nextPage="nextPage"
                        @prevPage="prevPage"
                        @changePage="changePage"
                    />
                </div>
            </div>
        </div>
    </section>
</template>