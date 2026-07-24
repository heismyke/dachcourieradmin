import { defineStore } from 'pinia'
export const useNotificationsStore = defineStore('notifications', {
  state: () => ({ items: [] as string[] }),
  actions: {
    push(message: string) {
      this.items.push(message)
    },
  },
})
