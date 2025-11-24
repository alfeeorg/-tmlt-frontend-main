// store/order.js
import { defineStore, skipHydrate } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

export const useOrderStore = defineStore('order', () => {
    const orderData = ref(
        useLocalStorage('pinia/order', [])
    )

    const clearOldOrderData = async () => {
        orderData.value = []
    }

    const saveOrderData = async (formData, deliveryType, totalWeight, totalPrice, productsList, orderId) => {
        orderData.value.push({ ...formData, delivery_type: deliveryType, total_weight: totalWeight, total_price: totalPrice, products: productsList, orderId: orderId })
    }

    return {
        clearOldOrderData, saveOrderData, orderData: skipHydrate(orderData)
    }
})