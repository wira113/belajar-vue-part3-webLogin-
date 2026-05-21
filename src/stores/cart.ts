import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as Array<{
      id: string | number
      name: string
      price: number
      image: string
      quantity: number
    }>,
    isCartOpen: false,
  }),
  getters: {
    totalItems: (state) => state.items.reduce((total, item) => total + item.quantity, 0),
    totalPrice: (state) => state.items.reduce((total, item) => total + item.price * item.quantity, 0),
  },
  actions: {
    toggleCart() {
      this.isCartOpen = !this.isCartOpen
    },
    addToCart(product: { id: string | number; name: string; price: number; image: string }) {
      const existingItem = this.items.find((item) => item.id === product.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({ ...product, quantity: 1 })
      }
      this.isCartOpen = true // Open cart when adding item
    },
    removeFromCart(productId: string | number) {
      const index = this.items.findIndex((item) => item.id === productId)
      if (index > -1) {
        this.items.splice(index, 1)
      }
    },
    updateQuantity(productId: string | number, quantity: number) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        item.quantity = quantity
        if (item.quantity <= 0) {
          this.removeFromCart(productId)
        }
      }
    },
    clearCart() {
      this.items = []
    },
  },
})
