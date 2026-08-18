import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/ThemeSlice";
import searchReducer from "../features/SearchSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    search: searchReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
