import { defineStore, skipHydrate } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

// Корзина
export const useCartStore = defineStore('cart', () => {
    const config = useRuntimeConfig()
    const { notify } = useNotification()

    const productsCart = ref(
        useLocalStorage('pinia/cart', [])    
    )
    
    // Уведомление при добавлении товара в корзину
    function addCartNotify() {
        notify({
            type: "success",
            title: "Товар в корзине",
        })
    }

    // Уведомление при добавлении товаров из share корзины
    function addShareCartNotify() {
        notify({
            type: "success",
            title: "Все товары добавлены в вашу корзину",
        })
    }

    // Уведомление при удалении товара из корзины
    function removeCartNotify() {
        notify({
            type: "warn",
            title: "Товар удалён из корзины",
        })
    }

    function addItemCheckQuantity(existingItem, minQtyOrder, object) {
        if (existingItem) {
            if (minQtyOrder) {
                existingItem.quantity += minQtyOrder
            } else {
                existingItem.quantity++
            }
        } else {
            const initialQuantity = minQtyOrder ? minQtyOrder : 1
            productsCart.value.push({ ...object, quantity: initialQuantity, isAdded: true, MinQtyOrder: minQtyOrder })
            addCartNotify()
        }
    }

    function addItemCheckQuantityShare(existingItem, minQtyOrder, object, quantity) {
        if (existingItem) {
            if (minQtyOrder) {
                existingItem.quantity += minQtyOrder
            } else {
                existingItem.quantity++
            }
        } else {
            const initialQuantity = quantity ? quantity : 1
            productsCart.value.push({ ...object, quantity: initialQuantity, isAdded: true, MinQtyOrder: minQtyOrder })
        }
    }

    const itemAddCartCategory = (object) => { // Добавление в корзину для кнопки в категории
        const existingItem = productsCart.value.find(el => el.id === object.id)
        let minQtyOrder = object.min_count
        
        ym(config.public.metrica_id, 'reachGoal', 'cart_add', {
            product_id: object.id,
            product_name: object.menu_title,
            product_price: object.price
        })

        addItemCheckQuantity(existingItem, minQtyOrder, object)
    }

    const itemAddCartProduct = (object) => { // Добавление в корзину для кнопки в товаре
        const existingItem = productsCart.value.find(el => el.id === object.id)
        let minQtyOrder = object.min_count

        ym(config.public.metrica_id, 'reachGoal', 'cart_add', {
            product_id: object.id,
            product_name: object.menu_title,
            product_price: object.price
        })

        addItemCheckQuantity(existingItem, minQtyOrder, object)
    }

    const itemAddCartShare = (objects) => { // Добавление в корзину для кнопки в share корзине
        for (const obj of objects) {
            const keys = Object.keys(obj)
            const id = keys[0] // Получаем id товара из ключа объекта
            const object = obj[id] // Получаем сам объект товара
            const quantity = Number(object.count) // Получаем количество товара
    
            const existingItem = productsCart.value.find(el => el.id === object.id)
            let minQtyOrder = object.min_count
    
            addItemCheckQuantityShare(existingItem, minQtyOrder, object, quantity)
        }
        ym(config.public.metrica_id, 'reachGoal', 'add_cart_share')
        addShareCartNotify()
        navigateTo('/cart/')
    }
    

    const itemRemoveCart = (id) => { // Удаление из корзины
        productsCart.value = productsCart.value.filter((number, i) => number != id)
        removeCartNotify()
    }

    const itemAddedCart = (id) => { // Проверка что товар в корзине
        const item = productsCart.value.find((item) => item.id === id)
        if (item) {
          item.isAdded = true
        }
    }

    const totalItemsCounts = () => { // Общее кол-во товаров в корзине
        let totalCount = 0
        for (const item of productsCart.value) {
            totalCount += item.quantity
        }
        return totalCount
    }

    const totalItemsPrice = () => { // Подсчёт общей цены корзины
        let totalPrice = 0
        for (const item of productsCart.value) {
            totalPrice += item.price * item.quantity
        }
        return totalPrice
    }

    const totalItemsWeight = () => { // Подсчёт общего веса корзины
        let totalWeight = 0
        for (const item of productsCart.value) {
            let weightStr = ''
    
            // Проверяем, есть ли в товаре поле package_size и есть ли в нем поле weight
            if (item.package_size && item.package_size.weight) {
                weightStr = item.package_size.weight
            } else if (item.weight) {
                weightStr = item.weight
            }
    
            // Преобразуем значение веса в число с плавающей точкой
            let weight = parseFloat(weightStr.toString().replace(',', '.'))
            if (!isNaN(weight)) {  // Проверяем, что weight действительно число
                totalWeight += weight * item.quantity
            }
        }
        return totalWeight.toFixed(1)  // Возвращаем общий вес в формате числа с плавающей точкой
    }

    const itemQtyChange = (id, quantity) => { // Изменение кол-ва каждого товара
        if (quantity < 0) {
            quantity = 0
        } else if (quantity > 1000000) {
            quantity = 1000000
        }
    
        const itemIndex = productsCart.value.findIndex(el => el.id === id)
        if (itemIndex !== -1) {
            if (quantity === 0) {
                productsCart.value.splice(itemIndex, 1)
                removeCartNotify()
            } else {
                const diff = quantity - productsCart.value[itemIndex].quantity
                productsCart.value[itemIndex].quantity += diff
            }
        }
    }

    const cartClear = () => { // Очистка корзины
        productsCart.value = []
    }

    return {
        itemAddCartCategory, itemAddCartProduct, itemAddCartShare, itemRemoveCart, itemAddedCart, totalItemsCounts, totalItemsPrice, totalItemsWeight, itemQtyChange, cartClear, productsCart: skipHydrate(productsCart)
    }
})