import { configureStore } from "@reduxjs/toolkit";
import tokensReducer from "./tokensSlice";
import uiReducer from "./uiSlice";

export const store = configureStore({
  reducer: {
    tokens: tokensReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ["tokens/updatePrices"],
        // Ignore these field paths in all actions
        ignoredActionPaths: ["payload.createdAt"],
        // Ignore these paths in the state
        ignoredPaths: ["tokens.items"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

