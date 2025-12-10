import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  items: { [productId: number]: number }; // { id: quantity }
}

const savedCart = localStorage.getItem("cart");

const initialState: CartState = {
  items: savedCart ? JSON.parse(savedCart) : {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<{ [id: number]: number }>) => {
      state.items = action.payload;
    },
    addToCart: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.items[id] = (state.items[id] || 0) + 1;
    },
    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const id = action.payload;

      if (state.items[id] > 1) {
        state.items[id] -= 1;
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      delete state.items[action.payload];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const {
  setCart,
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
