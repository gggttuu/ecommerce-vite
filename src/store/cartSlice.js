import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [], // {id, name, price, quantity, specsText}
    visible: false,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        toggleCart(state, action) {
            if (typeof action.payload === 'boolean') {
                state.visible = action.payload;
            } else {
                state.visible = !state.visible;
            }
        },
        addToCart(state, action) {
            const { id, name, price, specsText } = action.payload;
            const key = `${id}-${specsText || ''}`;
            const existing = state.items.find((item) => item.key === key);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({
                    key,
                    id,
                    name,
                    price,
                    quantity: 1,
                    specsText,
                });
            }
            state.visible = true; // 自动展开购物车
        },
        removeFromCart(state, action) {
            const key = action.payload;
            state.items = state.items.filter((item) => item.key !== key);
        },
        changeQuantity(state, action) {
            const { key, quantity } = action.payload;
            const item = state.items.find((i) => i.key === key);
            if (item && quantity > 0) {
                item.quantity = quantity;
            }
        },
        clearCart(state) {
            state.items = [];
        },
    },
});

export const { toggleCart, addToCart, removeFromCart, changeQuantity, clearCart } =
    cartSlice.actions;

export default cartSlice.reducer;
