const CART_KEY = "cart";

export const loadCart = () => {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveCart = (cart: unknown) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};