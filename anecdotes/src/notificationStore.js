import { create } from "zustand"

let notificationTimeout

const useNotificationStore = create((set) => ({
  notification: "",
  actions: {
    showNotification: (notification) => {
      clearTimeout(notificationTimeout)
      set({ notification })
      notificationTimeout = setTimeout(() => {
        set({ notification: "" })
      }, 5000)
    },
  },
}))

export const useNotification = () =>
  useNotificationStore((state) => state.notification)

export const useNotificationControls = () =>
  useNotificationStore((state) => state.actions)

export const showNotification = (notification) =>
  useNotificationStore.getState().actions.showNotification(notification)
