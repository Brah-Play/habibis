"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getMenuItemPrice, menuItems } from "./order-data";

const CartContext = createContext(null);
const STORAGE_KEY = "hawas-gh-kitchen-cart-v1";
const ORDERS_STORAGE_KEY = "hawas-gh-kitchen-orders-v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [previousOrders, setPreviousOrders] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed.map((item) => {
          const menuItem = item.type === "menu" && menuItems.find((product) => product.id === item.id);
          return menuItem ? { ...item, price: getMenuItemPrice(menuItem) } : item;
        }));
      }
    } catch {
      setItems([]);
    }
    try {
      const savedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders);
        if (Array.isArray(parsedOrders)) setPreviousOrders(parsedOrders);
      }
    } catch {
      setPreviousOrders([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(previousOrders));
    } catch {
      // Keep the in-memory order usable when browser storage is unavailable.
    }
  }, [items, previousOrders, ready]);

  const addItem = useCallback((product) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1, notes: "" }];
    });
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    if (quantity < 1) {
      setItems((current) => current.filter((item) => item.id !== id));
      return;
    }
    setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.min(99, quantity) } : item));
  }, []);

  const updateNotes = useCallback((id, notes) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, notes } : item));
  }, []);

  const removeItem = useCallback((id) => setItems((current) => current.filter((item) => item.id !== id)), []);
  const removePreviousOrder = useCallback((id) => setPreviousOrders((current) => current.filter((order) => order.id !== id)), []);
  const clearPreviousOrders = useCallback(() => setPreviousOrders([]), []);
  const clearCart = useCallback(() => setItems([]), []);
  const recordSentOrder = useCallback((details = {}) => {
    const orderedItems = Array.isArray(details.items) ? details.items : [];
    if (orderedItems.length === 0) return null;
    const order = {
      id: `order-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      items: orderedItems.map((item) => ({ ...item })),
      count: orderedItems.reduce((total, item) => total + item.quantity, 0),
      subtotal: orderedItems.reduce((total, item) => total + (item.price == null ? 0 : item.price * item.quantity), 0),
      hasUnpricedItems: orderedItems.some((item) => item.price == null),
      fulfilment: details.fulfilment ?? "Pickup",
      customerName: details.customerName ?? "",
      status: "sent",
    };
    setPreviousOrders((current) => [order, ...current]);
    setItems((current) => current.flatMap((item) => {
      const sentItem = orderedItems.find((ordered) => ordered.id === item.id);
      if (!sentItem) return [item];
      const remainingQuantity = item.quantity - sentItem.quantity;
      return remainingQuantity > 0 ? [{ ...item, quantity: remainingQuantity }] : [];
    }));
    return order;
  }, []);

  const value = useMemo(() => ({
    items,
    previousOrders,
    ready,
    addItem,
    setQuantity,
    updateNotes,
    removeItem,
    removePreviousOrder,
    clearPreviousOrders,
    clearCart,
    recordSentOrder,
    count: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + (item.price == null ? 0 : item.price * item.quantity), 0),
    hasUnpricedItems: items.some((item) => item.price == null),
  }), [items, previousOrders, ready, addItem, setQuantity, updateNotes, removeItem, removePreviousOrder, clearPreviousOrders, clearCart, recordSentOrder]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
