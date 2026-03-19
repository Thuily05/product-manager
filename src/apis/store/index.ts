import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./services/productService";
import modalReducer from "./slices/modalSlice";

const store = configureStore({
  reducer: {
    modal: modalReducer,
    [productApi.reducerPath]: productApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});

//khai bao kieu khi dung TS
export type AppStore = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
