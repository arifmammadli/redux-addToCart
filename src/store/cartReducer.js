import { ADD_TO_CART, REMOVE_FROM_CART } from "./actions";

const initialState = [];

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {

    case ADD_TO_CART: {
      const found = state.find(item => item.id === action.payload.id);

      if (found) {
        return state.map(item =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...state, { ...action.payload, qty: 1 }];
    }

    case REMOVE_FROM_CART:
      return state.filter(item => item.id !== action.payload);

    default:
      return state;
  }
};
