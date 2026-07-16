import { create } from 'zustand';

const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  
  addNotification: (notification) => {
    set({ 
      notifications: [notification, ...get().notifications],
      unreadCount: get().unreadCount + 1,
    });
  },
  
  markAsRead: (id) => {
    set({
      notifications: get().notifications.map(n => 
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadCount: get().notifications.filter(n => !n.isRead).length - 1,
    });
  },
  
  markAllAsRead: () => {
    set({
      notifications: get().notifications.map(n => ({ ...n, isRead: true })),
      unreadCount: 0,
    });
  },
  
  clearNotifications: () => {
    set({ notifications: [], unreadCount: 0 });
  },
}));

export default useNotificationStore;