import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Category, initialSelectedItemsTypes } from "../types/types";
import { initialSelectedItems } from "../constant";
import { loadBundle } from "../utils/localStorage";

type BundleState = {
  selectedItems: initialSelectedItemsTypes[];
};
const savedBundle = loadBundle();

const initialState: BundleState = {
  selectedItems: savedBundle || initialSelectedItems,
};

const bundleSlice = createSlice({
  name: "bundle",
  initialState,
  reducers: {
    increaseQuantity: (
      state,
      action: PayloadAction<{
        category: Category;
        productId: string;
        variantId?: string;
      }>,
    ) => {
      const item = state.selectedItems.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.variantId === action.payload.variantId,
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.selectedItems.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },
    decreaseQuantity: (
      state,
      action: PayloadAction<{
        productId: string;
        variantId?: string;
      }>,
    ) => {
      const itemIndex = state.selectedItems.findIndex(
        (item) =>
          item.productId === action.payload.productId &&
          item.variantId === action.payload.variantId,
      );

      if (itemIndex === -1) return;

      const item = state.selectedItems[itemIndex];

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.selectedItems.splice(itemIndex, 1);
      }
    },
  },
});

export const { increaseQuantity, decreaseQuantity } = bundleSlice.actions;

export default bundleSlice.reducer;
