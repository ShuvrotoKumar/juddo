import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Language = "en" | "bn";

interface UiState {
  language: Language;
}

const initialState: UiState = {
  language: "en",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },
  },
});

export const { setLanguage } = uiSlice.actions;
export default uiSlice.reducer;
