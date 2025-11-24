import { domain, rssMenuItems } from '~/composables/useTurboMeta'
import { deliveryContent } from '~/composables/useDeliveryContent'
import { useFilteredAttributes } from '~/composables/useFilteredAttributes'
import cleanContent from '~/composables/cleanContent'
import priceFormat from '~/composables/priceFormat'

// Унифицированный шаблон для RSS item
export function createRssItem(data, type) {
    // Получение отфильтрованных атрибутов, если это тип product
    const { filteredAttributes } = type === 'product' ? useFilteredAttributes(data.options, null, null, null) : { filteredAttributes: [] }

    // console.log(deliveryContent)
    const itemContent = `
        <header>
            <h1>${(data.longtitle || data.pagetitle) || (data.page.longtitle || data.page.pagetitle)}</h1>
            <menu>
                ${rssMenuItems.map(item => `<a href="${item.link}">${item.text}</a>`).join('')}
            </menu>
        </header>

        <main>
            ${type === 'static' ? `
                <section class="static-content__wrap">
                    <div class="container">
                        <div class="static-content">
                            ${data.content}
                        </div>
                    </div>
                </section>
            ` : ''}

            ${type === 'catalog' ? `
                <section class="catalog-wrap">
                    <div class="container">
                        <div class="catalog">
                            ${data.categories.map(category => `
                                <div class="catalog-item">
                                    <div class="catalog-item__header">
                                        <a 
                                            href="${domain}category/${category.url}/"
                                            title="${category.seo_title ? category.seo_title : category.menu_title}"
                                            class="catalog-item__title"
                                        >
                                            ${ category.seo_title ? category.seo_title : category.menu_title }
                                        </a>
                                        <picture class="catalog-item__image">
                                            <img 
                                                src="${ category.image?.url || domain + 'tmlt-plug.png' }"
                                                alt="${ category.image?.alt ? category.image?.alt : category.menu_title }"
                                                title="${ category.image?.title ? category.image?.title : category.menu_title }" 
                                            />
                                        </picture>
                                    </div>
                                    <div class="catalog-item__content">
                                        <ul class="catalog-item__subcategories">
                                            ${category.subcategories.map(subcategory => `
                                                <li class="catalog-item__subcategories_item">
                                                    <a 
                                                        href="${domain}category/${subcategory.url}/"
                                                        title="${subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title}"
                                                    >
                                                        ${subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title}
                                                    </a>
                                                </li>
                                            `).join('') }
                                        </ul>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </section>
            ` : ''}

            ${type === 'index' ? `
                <section class="homepage-catalog__wrap">
                    <div class="container">
                        <div class="homepage-catalog">
                            <div class="homepage-catalog__all">
                                <a href="${domain}catalog/">
                                    Перейти ко всем категориям
                                </a>
                            </div>
                            <div class="homepage-catalog__list">
                                ${data.categories.map(category => `
                                    <div class="catalog-item">
                                        <div class="catalog-item__header">
                                            <a 
                                                href="${domain}category/${category.url}/"
                                                title="${ category.seo_title ? category.seo_title : category.menu_title }"
                                                class="catalog-item__title"
                                            >
                                                ${ category.seo_title ? category.seo_title : category.menu_title }
                                            </a>
                                            <picture class="catalog-item__image">
                                                <img 
                                                    src="${ category.image?.url || domain + 'tmlt-plug.png' }" 
                                                    alt="${ category.image?.alt ? category.image?.alt : category.menu_title }" 
                                                    title="${ category.image?.title ? category.image?.title : category.menu_title }"
                                                />
                                            </picture>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </section>
            ` : ''}

            ${type === 'product' ? `
                <section class="product-common__info_wrap">
                    <div class="container">
                        <div class="product-common__info">
                            <div class="product-common__info_availability">
                                ${ (data.in_stock === 0 || data.count === 0) ? 'Нет в наличии' : 'Товар в наличии' }
                            </div>
                            <div class="product-common__info_sku">
                                Артикул:&nbsp;<span>${data.article}</span>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section class="product-info__wrap">
                    <div class="container">
                        <div class="product-info">
                            <div class="product-info__image_wrap">
                                <picture class="product-info__image">
                                    <img 
                                        src="${ data.image?.url || domain + 'tmlt-plug.png' }" 
                                        alt="${ data.image?.alt ? data.image?.alt : data.menu_title }" 
                                        title="${ data.image?.title ? data.image?.title : data.menu_title }"
                                    />
                                </picture>
                            </div>
                            <div class="product-info__content">
                                ${ data.seo_description ? `
                                    <div class="product-info__description">
                                        <span class="title-h5">Описание</span>
                                        <div class="product-info__description_content">
                                            ${ cleanContent(data.seo_description) }
                                        </div>
                                    </div>
                                ` : '' }
                            </div>
                            <div class="product-info__sidebar_wrap">
                                <div class="product-info__sidebar">
                                    <div class="product-info__sidebar_item">
                                        ${ (data.count === 0 || !data.count || priceFormat(data.price) === '0' || !data.price) ? `
                                            <span class="product-info__price title-h3">По запросу</span>
                                        ` : `
                                            <span class="product-info__price title-h3">
                                                от&nbsp;${ priceFormat(data.price)}
                                                &nbsp;₽&nbsp;
                                                <sup>
                                                    ${ data.unit ? '/' + data.unit : '' }
                                                </sup>
                                            </span>
                                        `}
                                    </div>

                                    ${ data.package_size ? `
                                        <div class="product-info__sidebar_item">
                                            
                                        </div>
                                    ` : '' }
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="product-content__wrap">
                    <div class="container">
                        <div class="product-content">

                            ${ data.content ? `
                                <div class="product-content__item">
                                    <h3 class="title-h4">Описание</h3>
                                    <div class="product-content__description">
                                        ${ cleanContent(data.content) }
                                    </div>
                                </div>
                            ` : '' }

                            ${ data.options ? `
                                <div class="product-content__item">
                                    <h3 class="title-h4">Характеристики</h3>
                                    <table class="product-content__attributes">
                                        <tbody>
                                            ${ filteredAttributes.value.map(attribute => `
                                                <tr class="product-content__attributes_item">
                                                    <td class="product-content__attributes_key">
                                                        ${ attribute.key }
                                                    </td>
                                                    <td class="product-content__attributes_value">
                                                        ${ attribute.value }
                                                    </td>
                                                </tr>
                                            `).join('') }
                                        </tbody>
                                    </table>
                                </div>
                            ` : '' }

                            <div class="product-content__item">
                                <h3 class="title-h4">Доставка</h3>
                                <div class="product-content__delivery">
                                    ${ deliveryContent.value }
                                </div>
                            </div>
                            
                            <div class="product-content__item">
                                <h3 class="title-h4">Методы оплаты</h3>
                                <div class="product-content__payments">
                                    <h3>Физические лица</h3>
                                    <p>Персонализированный эквайринг выставленный менеджером компании. Предоплата по предварительному согласованию укомплектованного заказа - 100%.</p>
                                    <h3>Юридические лица</h3>
                                    <p>Оплата через банковский счет. Предоплата по предварительному согласованию укомплектованного заказа - 100%</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            ` : ''}

            
            ${type === 'category' ? `
                ${ data.subcategories.length > 0 ? `
                    <section class="subcategories-wrap">
                        <div class="container">
                            <div class="subcategories">
                                ${data.subcategories.map(subcategory => `
                                    <a href="${domain}category/${subcategory.url}/" class="subcategories-item">
                                        <div class="subcategories-item__image_wrap">
                                            <picture class="subcategories-item__image">
                                                <img 
                                                    src="${ subcategory.image?.url || domain + 'tmlt-plug.png' }" 
                                                    alt="${ subcategory.image?.alt ? subcategory.image?.alt : subcategory.menu_title }" 
                                                    title="${ subcategory.image?.title ? subcategory.image?.title : subcategory.menu_title }" 
                                                />
                                            </picture>
                                        </div>
                                        <div class="subcategories-item__content">
                                            <span class="subcategories-item__title">
                                                ${ subcategory.seo_title ? subcategory.seo_title : subcategory.menu_title }
                                            </span>
                                            <span class="subcategories-item__counter">
                                                Товары: ${ subcategory.all_product_count }
                                            </span>
                                        </div>
                                    </a>
                                `).join('')}
                            </div>
                        </div>
                    </section>
                ` : '' }

                <section class="category-sidebar__wrap">
                    <div class="container">
                        <div class="category-sidebar">
                            ${ cleanContent(data.seo_description) ? `
                                <div class="category-sidebar__info">
                                    ${ cleanContent(data.seo_description) }
                                </div>
                            ` : '' }
                            
                            <div class="category-sidebar__back">
                                <a href="${domain}catalog/">В каталог</a
                            </div>
                            
                            ${ cleanContent(data.seo_bottom) ? `
                                <div class="category-sidebar__excerpt">
                                    ${ cleanContent(data.seo_bottom) }
                                </div>
                            ` : '' }

                        </div>
                    </div>
                </section>

                <section class="category-products__wrap">
                    <div class="container">
                        <div class="category-products products">
                            ${ data.products.map(product => `
                                <a href="${domain}product/${product.url}/" class="products-item">
                                    <div class="products-item__image_wrap">
                                        <picture class="products-item__image">
                                            <img 
                                                src="${ product.image?.url || domain + 'tmlt-plug.png' }" 
                                                alt="${ product.image?.alt ? product.image?.alt : product.menu_title }" 
                                                title="${ product.image?.title ? product.image?.title : product.menu_title }" 
                                            />
                                        </picture>
                                    </div>
                                    <div class="products-item__content">
                                        ${ (product.count === 0 || !product.count || priceFormat(product.price) === '0' || !product.price) ? `
                                            <span class="product-item__price title-h3">По запросу</span>
                                        ` : `
                                            <span class="product-item__price title-h3">
                                                от&nbsp;${ priceFormat(product.price)}
                                                &nbsp;₽&nbsp;
                                                <sup>
                                                    ${ product.unit ? '/' + product.unit : '' }
                                                </sup>
                                            </span>
                                        `}
                                        <span class="products-item__sku">
                                            Арт. ${ product.article }
                                        </span>
                                        <span class="products-item__title">
                                            ${ product.seo_title ? product.seo_title : product.menu_title }
                                        </span>
                                    </div>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                </section>

                ${ cleanContent(data.content) ? `
                    <section class="category-description__wrap">
                        <div class="container">
                            <div class="category-description">
                                ${ cleanContent(data.content) }
                            </div>
                        </div>
                    </section>
                ` : '' }
            ` : '' }
        </main>
    `
    return {
        _attributes: { turbo: 'true' },
        link: `${ domain }${ type === 'product' ? 'product/' : type === 'category' ? 'category/' : '' }${data.url || ''}/`,
        title: data.seotitle || data.pagetitle,
        'turbo:content': {
            _attributes: { 'xmlns:turbo': 'http://turbo.yandex.ru' },
            _cdata: itemContent.replace(/\s{2,}/g, ' ').trim()
        }
    }
}