import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productReducer";
import authReducer from "./authReducer";

const store = configureStore({
  reducer: {
    products: productReducer,
    auth: authReducer,
  },
});

export default store;
