import { configureStore } from '@reduxjs/toolkit';
import questionnaireReducer from './features/questionnaireSlice.js';

export const store = configureStore({
  reducer: {
    questionnaire: questionnaireReducer,
  },
});
